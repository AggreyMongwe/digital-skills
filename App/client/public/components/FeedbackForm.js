import React, {useState} from 'react';

export default function FeedbackForm({api}){
  const [name,setName]=useState('');
  const [rating,setRating]=useState('Very useful');
  const [comments,setComments]=useState('');
  const [msg,setMsg]=useState('');

  async function submit(e){
    e.preventDefault();
    const res = await fetch(`${api}/api/feedback`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({name,rating,comments})
    });
    if (res.ok){
      setMsg('Feedback saved — thank you!');
      setName(''); setComments('');
    } else setMsg('Error saving feedback.');
  }

  return (
    <div className="card">
      <h2>Quick Feedback</h2>
      <form onSubmit={submit}>
        <label>Name (optional)</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} />
        <label>How useful was the session?</label>
        <select className="input" value={rating} onChange={e=>setRating(e.target.value)}>
          <option>Very useful</option>
          <option>Somewhat useful</option>
          <option>Not useful</option>
        </select>
        <label>Comments</label>
        <textarea className="input" value={comments} onChange={e=>setComments(e.target.value)} rows="3" />
        <div style={{marginTop:10}}>
          <button className="btn" type="submit">Submit Feedback</button>
        </div>
      </form>
      {msg && <p className="small" style={{marginTop:8}}>{msg}</p>}
    </div>
  );
}
