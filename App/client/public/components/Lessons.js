import React from 'react';

export default function Lessons({lessons}){
  return (
    <div className="card">
      <h2>Lessons</h2>
      {lessons.length===0 && <p className="small">No lessons yet.</p>}
      {lessons.map(l => (
        <div key={l.id} style={{marginTop:10}}>
          <strong>{l.title}</strong>
          <p className="small">{l.summary}</p>
        </div>
      ))}
    </div>
  );
}
