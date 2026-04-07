import React, { useState } from 'react';
import TherapistReferral from './TherapistReferral';

const questions = [
  "My mind feels constantly occupied", 
  "I find it hard to switch off from work",
  "Small things feel more overwhelming than usual", 
  "I feel low on energy even after rest",
  "My body feels tense or uncomfortable", 
  "I struggle to stay focused on tasks",
  "I feel rushed or under pressure", 
  "I’ve had time to pause or breathe", 
  "I’ve done something that felt good for me", 
  "I feel supported or connected to someone"
];

function StressScale({ user }) {
  const [answers, setAnswers] = useState(Array(10).fill(0));
  const [result, setResult] = useState(null);

  const handleSelect = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    let totalScore = 0;
    answers.forEach((ans, index) => {
      // Reverse scoring for positive items (8, 9, 10)
      if (index >= 7) { 
        totalScore += (4 - ans); 
      } else { 
        totalScore += ans; 
      }
    });

    let currentResult = {};
    if (totalScore <= 10) currentResult = { category: "Steady Zone", text: "You’re managing your current demands fairly well." };
    else if (totalScore <= 20) currentResult = { category: "Early Strain", text: "Some areas may be starting to feel stretched." };
    else if (totalScore <= 30) currentResult = { category: "High Strain", text: "You’re carrying quite a bit right now." };
    else currentResult = { category: "Overloaded", text: "Things seem quite heavy at the moment." };

    setResult(currentResult);

    // Save result with the specific userId
    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        userId: user.id, 
        assessmentName: 'Stress Scale', 
        score: totalScore, 
        category: currentResult.category 
      })
    })
    .catch(err => console.error("Error saving assessment:", err));
  };

  return (
    <div style={{ animation: 'slideUp 0.5s ease-out' }}>
      <h2 style={{ color: '#0f172a', fontWeight: '800' }}>Stress Assessment</h2>
      <p style={{ color: '#64748b', marginBottom: '30px' }}>Reflect on your experiences over the past few days.</p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '600', color: '#1e293b' }}>{index + 1}. {q}</p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="0">Not at all</option>
            <option value="1">Slightly</option>
            <option value="2">Sometimes</option>
            <option value="3">Quite a bit</option>
            <option value="4">Almost always</option>
          </select>
        </div>
      ))}

      <button onClick={calculateScore} style={{ width: '100%', padding: '16px' }}>
        Get Results & Save
      </button>

      {result && (
        <div style={{ marginTop: '40px', animation: 'slideUp 0.5s ease' }}>
          <div className="result-box">
            <h3 style={{ color: '#0f172a', fontWeight: '800' }}>{result.category}</h3>
            <p style={{ color: '#475569', lineHeight: '1.6' }}>{result.text}</p>
          </div>
          
          {/* Automatically suggest a therapist for any level of strain */}
          {result.category !== "Steady Zone" && (
            <TherapistReferral 
              user={user} 
              assessmentName="Stress Scale" 
            />
          )}
        </div>
      )}
    </div>
  );
}

export default StressScale;