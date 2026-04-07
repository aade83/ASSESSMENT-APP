import React, { useState } from 'react';

const items = [
  "My teenager struggles to stay focused on studies or tasks.",
  "My teenager starts tasks but leaves them incomplete.",
  "My teenager gets easily distracted by surroundings.",
  "My teenager frequently forgets assignments or deadlines.",
  "My teenager has difficulty organizing schoolwork.",
  "My teenager avoids tasks requiring sustained mental effort.",
  "My teenager acts or speaks without thinking of consequences.",
  "My teenager interrupts others or struggles to wait their turn.",
  "My teenager appears restless, fidgety, or unable to sit still.",
  "My teenager struggles to unwind or feels constantly 'on the go'.",
  "My teenager has sudden mood changes or gets frustrated quickly.",
  "My teenager struggles with motivation or self-discipline."
];

function AdhdCheck() {
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);

  const toggleItem = (index) => {
    if (selected.includes(index)) {
      setSelected(selected.filter(i => i !== index));
    } else {
      setSelected([...selected, index]);
    }
  };

  const calculateScore = () => {
    const score = selected.length;
    let currentResult = {};
    
    if (score <= 3) currentResult = { category: "Low Likelihood", text: "Some scattered behaviours, but within normal adolescent range. At this stage, inconsistency is more about habits than underlying difficulty." };
    else if (score <= 7) currentResult = { category: "Moderate Concerns", text: "Your child seems to be finding it difficult to stay consistent. It can be hard to tell if this is part of growing up or a genuine struggle." };
    else currentResult = { category: "High Likelihood", text: "Your child may be experiencing ongoing difficulty with attention and managing frustration. It may be a sign they need more support." };

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'Adolescent ADHD Check', score: score, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#0f172a', fontWeight: '800' }}>Adolescent ADHD Parent Check</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Select all statements that apply to your teenager over the past 6 months. </p>
      
      <div style={{ display: 'grid', gap: '12px', marginBottom: '30px' }}>
        {items.map((text, index) => (
          <div key={index} 
            onClick={() => toggleItem(index)}
            style={{ 
              padding: '16px', borderRadius: '16px', border: '1px solid #e2e8f0', cursor: 'pointer',
              background: selected.includes(index) ? '#fef2f2' : 'white',
              borderColor: selected.includes(index) ? '#ef4444' : '#e2e8f0',
              transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '12px'
            }}>
            <div style={{ width: '20px', height: '20px', border: '2px solid #ef4444', borderRadius: '6px', background: selected.includes(index) ? '#ef4444' : 'transparent' }}></div>
            <span style={{ fontSize: '15px', fontWeight: '500', color: '#1e293b' }}>{text} </span>
          </div>
        ))}
      </div>

      <button onClick={calculateScore}>Calculate Likelihood ({selected.length} Selected)</button>
      
      {result && (
        <div className="result-box" style={{ borderLeftColor: '#ef4444' }}>
          <h3>{result.category}</h3>
          <p>{result.text} </p>
        </div>
      )}
    </div>
  );
}

export default AdhdCheck;