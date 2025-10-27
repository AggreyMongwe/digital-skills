require('dotenv').config();
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
const port = process.env.PORT || 4000;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'supersecretadmintoken';

app.use(cors());
app.use(express.json());

// Database
const db = new sqlite3.Database(path.join(__dirname, 'db.sqlite'));

// Get lessons
app.get('/api/lessons', (req, res) => {
  db.all("SELECT id, title, summary FROM lessons", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Sign up endpoint
app.post('/api/signups', (req, res) => {
  const { name, contact, interest, notes } = req.body;
  const timestamp = new Date().toISOString();
  const stmt = db.prepare("INSERT INTO signups (timestamp, name, contact, interest, notes) VALUES (?, ?, ?, ?, ?)");
  stmt.run(timestamp, name, contact, interest, notes, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
  stmt.finalize();
});

// Feedback endpoint
app.post('/api/feedback', (req, res) => {
  const { name, rating, comments } = req.body;
  const timestamp = new Date().toISOString();
  const stmt = db.prepare("INSERT INTO feedback (timestamp, name, rating, comments) VALUES (?, ?, ?, ?)");
  stmt.run(timestamp, name, rating, comments, function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
  stmt.finalize();
});

// Admin: get signups (protected by token)
app.get('/api/admin/signups', (req, res) => {
  const token = req.query.token || req.headers['x-admin-token'];
  if (token !== ADMIN_TOKEN) return res.status(403).json({ error: 'Forbidden' });
  db.all("SELECT * FROM signups ORDER BY id DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Admin: get feedback
app.get('/api/admin/feedback', (req, res) => {
  const token = req.query.token || req.headers['x-admin-token'];
  if (token !== ADMIN_TOKEN) return res.status(403).json({ error: 'Forbidden' });
  db.all("SELECT * FROM feedback ORDER BY id DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Default route (optional)
app.get('/', (req, res) => {
  res.send('Digital Skills Server is running.');
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
