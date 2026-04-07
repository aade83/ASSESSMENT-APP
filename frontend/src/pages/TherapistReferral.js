import React, { useState } from 'react';

function TherapistReferral({ user, assessmentName, showPsychologistPush }) {
  const [responded, setResponded] = useState(false);

  const handleResponse = (isInterested) => {
    fetch('http://127.0.0.1:5001/api/book-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user?.id,
        userName: user?.name,
        userEmail: user?.email,
        interested: isInterested,
        assessmentName: assessmentName
      })
    });
    setResponded(true);
  };

  if (responded) {
    return (
      <div className="result-box" style={{ background: '#f0fdf4', borderLeftColor: '#22c55e' }}>
        <p style={{ fontWeight: '600', color: '#166534', margin: 0 }}>Thank you for your response. We have noted your preference. </p>
      </div>
    );
  }

  return (
    <div className="result-box" style={{ background: '#f8fafc', borderLeft: '6px solid #6366f1' }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#1e293b' }}>Would you like help understanding your patterns more clearly? </h4>
      <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>
        A conversation with a psychologist can help you explore practical ways to support yourself. [cite: 81]
      </p>
      
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        <button 
          onClick={() => handleResponse(true)}
          style={{ background: '#6366f1', fontSize: '14px', padding: '10px 20px', marginTop: 0 }}
        >
          Yes, I’d like to speak to a psychologist [cite: 84]
        </button>
        <button 
          onClick={() => handleResponse(false)}
          style={{ background: 'transparent', color: '#64748b', border: '1px solid #e2e8f0', fontSize: '14px', padding: '10px 20px', marginTop: 0, boxShadow: 'none' }}
        >
          I’d like to observe for now [cite: 85]
        </button>
      </div>
      
      <p style={{ marginTop: '15px', fontSize: '12px', fontWeight: '700', color: '#94a3b8', textAlign: 'right' }}>
        Expert: David Kaushik 
      </p>
    </div>
  );
}

export default TherapistReferral;