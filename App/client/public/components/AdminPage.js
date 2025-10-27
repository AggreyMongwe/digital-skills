import React, {useState} from 'react';

export default function AdminPage({api}){
  const [token,setToken]=useState('');
  const [signups,setSignups]=useState([]);
  const [feedback,setFeedback]=useState([]);
  const [msg,setMsg]=useState('');

  async function loadData(){
    if(!token){ setMsg('Enter admin token'); return; }
    try {
      const s = await fetch(`${api}/api/admin/signups?token=${token}`).then(r=>r.json());
      const f = await fetch(`${api}/api/admin/feedback?token=${token}`).then(r=>r.json());
      if (s.error || f.error) {
        setMsg('Failed to load (check token)');
        setSignups([]); setFeedback([]);
      } else {
        setSignups(s); setFeedback(f); setMsg('Loaded data');
      }
    } catch (e){
      setMsg('Error loading admin data');
    }
  }

  function downloadCSV(rows, filename){
    if(!rows || rows.length===0) return alert('No rows to download');
    const keys = Object.keys(rows[0]);
    const csv = [
      keys.join(','),
      ...rows.map(r => keys.map(k => `"${String(r[k]||'').replace(/"/g,'""')}"`).join(','))
    ].join('\n');
    const blob = new Blob([csv], {type:'text/csv'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="card">
      <h2>Admin</h2>
      <p className="small">Enter admin token to view signups and feedback (token stored on server)</p>
      <input className="input" value={token} onChange={e=>setToken(e.target.value)} placeholder="admin token" />
      <div style={{marginTop:8, display:'flex', gap:8}}>
        <button className="btn" onClick={loadData}>Load</button>
      </div>
      <div style={{marginTop:10}}>
        <div className="small">{msg}</div>
        <h3>Signups</h3>
        {signups.map(s => (
          <div key={s.id} style={{padding:8, borderBottom:'1px solid #eee'}}>
            <strong>{s.name || '—'}</strong> <span className="small">({s.contact})</span>
            <div className="small">{s.interest} — {new Date(s.timestamp).toLocaleString()}</div>
            <div className="small">{s.notes}</div>
          </div>
        ))}
        <div style={{marginTop:8}}>
          <button className="btn" onClick={()=>downloadCSV(signups, 'signups.csv')}>Download signups CSV</button>
        </div>

        <h3 style={{marginTop:12}}>Feedback</h3>
        {feedback.map(f => (
          <div key={f.id} style={{padding:8, borderBottom:'1px solid #eee'}}>
            <strong>{f.name || '—'}</strong>
            <div className="small">{f.rating} — {new Date(f.timestamp).toLocaleString()}</div>
            <div className="small">{f.comments}</div>
          </div>
        ))}
        <div style={{marginTop:8}}>
          <button className="btn" onClick={()=>downloadCSV(feedback, 'feedback.csv')}>Download feedback CSV</button>
        </div>
      </div>
    </div>
  );
}
