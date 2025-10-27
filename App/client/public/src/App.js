import React, { useEffect, useState } from 'react';
import Lessons from './components/Lessons';
import SignupForm from './components/SignupForm';
import FeedbackForm from './components/FeedbackForm';
import AdminPage from './components/AdminPage';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function App(){
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    fetch(`${API}/api/lessons`).then(r=>r.json()).then(setLessons).catch(console.error);
  }, []);

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>Digital Skills for Everyone</h1>
          <div className="small">Community learning hub — simple, local, free</div>
        </div>
        <div className="small">Lead: Aggrey Mongwe</div>
      </div>

      <div className="card">
        <h2>About</h2>
        <p className="small">Short lessons and sign-up form for community workshops. No account required.</p>
      </div>

      <Lessons lessons={lessons} />

      <SignupForm api={API} />
      <FeedbackForm api={API} />

      <AdminPage api={API} />

    </div>
  );
}

export default App;
