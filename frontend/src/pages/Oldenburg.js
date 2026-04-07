import React, { useState } from 'react';

const questions = [
  { text: "I always find new and interesting aspects in my work.", type: "reverse" },
  { text: "There are days when I feel tired before I arrive at work.", type: "standard" },
  { text: "It happens more and more often that I talk about my work in a negative way.", type: "standard" },
  { text: "After work, I tend to need more time than in the past in order to relax and feel better.", type: "standard" },
  { text: "I can tolerate the pressure of my work very well.", type: "reverse" },
  { text: "Lately, I tend to think less at work and do my job almost mechanically.", type: "standard" },
  { text: "I find my work to be a positive challenge.", type: "reverse" },
  { text: "During my work, I often feel emotionally drained.", type: "standard" },
  { text: "Over time, one can become disconnected from this type of work.", type: "standard" },
  { text: "After working, I have enough energy for my leisure activities.", type: "reverse" },
  { text: "Sometimes I feel sickened by my work tasks.", type: "standard" },
  { text: "After my work, I usually feel worn out and weary.", type: "standard" },
  { text: "This is the only type of work that I can imagine myself doing.", type: "reverse" },
  { text: "Usually, I can manage the amount of my work well.", type: "reverse" },
  { text: "I feel more and more engaged in my work.", type: "reverse" },
  { text: "When I work, I usually feel energized.", type: "reverse" }
];

function Oldenburg() {
  // Initialize with 1s since there is no "0" option
  const [answers, setAnswers] = useState(Array(16).fill(1));
  const [result, setResult] = useState(null);

  const handleSelect = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    let totalScore = 0;
    answers.forEach((ans, index) => {
      if (questions[index].type === "reverse") {
        // Reverse scoring logic: 1->4, 2->3, 3->2, 4->1
        totalScore += (5 - ans);
      } else {
        totalScore += ans;
      }
    });

    // We calculate the average score of the two subscales to match your document's 8-32 rating system
    let adjustedScore = Math.round(totalScore / 2);

    let currentResult = {};
    if (adjustedScore <= 15) currentResult = { category: "Low Burnout", text: "Your responses suggest low levels of burnout. You are likely feeling relatively balanced." };
    else if (adjustedScore <= 25) currentResult = { category: "Moderate Burnout", text: "There are some indications of burnout beginning to develop. You may occasionally feel tired or disconnected." };
    else currentResult = { category: "High Burnout", text: "Your responses suggest a higher level of burnout. You may be experiencing persistent exhaustion and detachment." };

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'Oldenburg Burnout', score: adjustedScore, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#1e293b' }}>Oldenburg Burnout Inventory</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Please answer the following based on how you feel about your work.</p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500', color: '#334155' }}>{index + 1}. {q.text}</p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="1">Strongly Disagree</option>
            <option value="2">Disagree</option>
            <option value="3">Agree</option>
            <option value="4">Strongly Agree</option>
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

export default Oldenburg;