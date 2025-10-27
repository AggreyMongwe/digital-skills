const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./db.sqlite');

db.serialize(() => {
  // Signups table
  db.run(`
    CREATE TABLE IF NOT EXISTS signups (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT,
      name TEXT,
      contact TEXT,
      interest TEXT,
      notes TEXT
    )
  `);

  // Feedback table
  db.run(`
    CREATE TABLE IF NOT EXISTS feedback (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      timestamp TEXT,
      name TEXT,
      rating TEXT,
      comments TEXT
    )
  `);

  // Lessons table (optional, prefill)
  db.run(`
    CREATE TABLE IF NOT EXISTS lessons (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      summary TEXT
    )
  `);

  // Insert sample lessons if empty
  db.get("SELECT COUNT(*) as c FROM lessons", (err, row) => {
    if (!err && row.c === 0) {
      const stmt = db.prepare("INSERT INTO lessons (title, summary) VALUES (?, ?)");
      stmt.run("Getting started with email", "What email is, how to create an account and how to send emails.");
      stmt.run("Searching the web safely", "How to use a search engine and spot trustworthy results.");
      stmt.run("Applying for jobs online", "Find job sites, create a simple CV, and submit an application.");
      stmt.run("Messaging & video calls", "Overview of common apps and how to make calls.");
      stmt.finalize();
    }
  });
});

db.close(() => {
  console.log("Database initialized (db.sqlite).");
});
