import React, {useState} from 'react';

export default function SignupForm({api}){
  const [name,setName]=useState('');
  const [contact,setContact]=useState('');
  const [interest,setInterest]=useState('Email basics');
  const [notes,setNotes]=useState('');
  const [msg,setMsg]=useState('');

  async function submit(e){
    e.preventDefault();
    const res = await fetch(`${api}/api/signups`, {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({name,contact,interest,notes})
    });
    if (res.ok){
      setMsg('Sign-up saved — thank you!');
      setName(''); setContact(''); setNotes('');
    } else {
      setMsg('Error saving sign-up.');
    }
  }

  return (
    <div className="card">
      <h2>Workshop Sign-up</h2>
      <form onSubmit={submit}>
        <label>Full name</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} required />
        <label>Phone or email</label>
        <input className="input" value={contact} onChange={e=>setContact(e.target.value)} required />
        <label>Topic</label>
        <select className="input" value={interest} onChange={e=>setInterest(e.target.value)}>
          <option>Email basics</option>
          <option>Searching the web</option>
          <option>Job applications</option>
          <option>Messaging & Video calls</option>
        </select>
        <label>Notes (optional)</label>
        <textarea className="input" value={notes} onChange={e=>setNotes(e.target.value)} rows="3" />
        <div style={{marginTop:10}}>
          <button className="btn" type="submit">Sign up</button>
        </div>
      </form>
      {msg && <p className="small" style={{marginTop:8}}>{msg}</p>}
    </div>
  );
}
