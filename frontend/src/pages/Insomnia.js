import React, { useState } from 'react';

const questions = [
  "Difficulty falling asleep (Initial Insomnia)", "Difficulty staying asleep (Middle Insomnia)",
  "Problem waking up too early (Terminal Insomnia)", "How satisfied/dissatisfied are you with your current sleep pattern?",
  "How noticeable to others do you think your sleep problem is?", "How worried/distressed are you about your current sleep problem?",
  "To what extent does your sleep problem interfere with daily functioning?"
];

function Insomnia() {
  const [answers, setAnswers] = useState(Array(7).fill(0));
  const [result, setResult] = useState(null);

  const handleSelect = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    let totalScore = 0;
    answers.forEach(ans => totalScore += ans);

    let currentResult = {};
    if (totalScore <= 7) currentResult = { category: "Restful Zone", text: "Your sleep seems to be working fairly well for you right now." };
    else if (totalScore <= 14) currentResult = { category: "Light Sleep Disturbance", text: "You might be starting to notice small shifts in your sleep." };
    else if (totalScore <= 21) currentResult = { category: "Strained Sleep", text: "Sleep may be feeling like a bit of a struggle lately." };
    else currentResult = { category: "Exhausted & Disrupted", text: "Right now, sleep may feel quite frustrating or exhausting." };

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'Insomnia Severity Index', score: totalScore, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#1e293b' }}>Insomnia Severity Index (ISI)</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Please rate the current (last 2 weeks) severity of your sleep problems.</p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500', color: '#334155' }}>{index + 1}. {q}</p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="0">0 - None / Satisfied</option>
            <option value="1">1 - Mild / Barely</option>
            <option value="2">2 - Moderate / Neutral</option>
            <option value="3">3 - Severe / Dissatisfied</option>
            <option value="4">4 - Very Severe / Very Much</option>
          </select>
        </div>
      ))}

      <button onClick={calculateScore}>Get Results & Save</button>

      {result && (
        <div className="result-box">
          <h3 style={{ margin: '0 0 8px 0', color: '#1e293b' }}>{result.category}</h3>
          <p style={{ margin: 0, color: '#475569', lineHeight: '1.6' }}>{result.text}</p>
        </div>
      )}
    </div>
  );
}

export default Insomnia;