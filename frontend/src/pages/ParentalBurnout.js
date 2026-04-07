import React, { useState } from 'react';

const questions = [
  "I feel completely run down by my role as a parent",
  "I have the sense that I’m really worn out as a parent",
  "I’m so tired out by my role as a parent that sleeping doesn’t feel like enough",
  "When I get up in the morning and have to face another day with my child(ren), I feel exhausted before I've even started",
  "I find it exhausting just thinking of everything I have to do for my child(ren)",
  "I have zero energy for looking after my child(ren)",
  "My role as a parent uses up all my resources",
  "I sometimes have the impression that I’m looking after my child(ren) on autopilot",
  "I’m in survival mode in my role as a parent",
  "I don’t think I’m the good father/mother that I used to be to my child(ren)",
  "I tell myself that I’m no longer the parent I used to be",
  "I’m ashamed of the parent that I’ve become",
  "I’m no longer proud of myself as a parent",
  "I have the impression that I’m not myself anymore when I’m interacting with my child(ren)",
  "I feel as though I’ve lost my direction as a dad/mum",
  "I can’t stand my role as father/mother anymore",
  "I can’t take being a parent anymore",
  "I feel like I can’t take any more as a parent",
  "I feel like I can’t cope as a parent",
  "I don’t enjoy being with my child(ren)",
  "I do what I’m supposed to do for my child(ren), but nothing more",
  "Outside the usual routines, I’m no longer able to make an effort for my child(ren)",
  "I’m no longer able to show my child(ren) how much I love them"
];

function ParentalBurnout() {
  const [answers, setAnswers] = useState(Array(23).fill(0));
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
    if (totalScore < 47) currentResult = { category: "Managing the Parenting Load", text: "Right now, you seem to be managing the demands of parenting fairly well. There may be tiring days, but they don’t feel constant." };
    else if (totalScore <= 87) currentResult = { category: "Parenting Strain Building Up", text: "You may be starting to feel the strain of parenting more consistently. There might be moments where you feel drained or disconnected." };
    else currentResult = { category: "Parental Burnout (High Load)", text: "Right now, parenting may feel deeply exhausting. You might feel constantly drained, more easily frustrated, or emotionally distant." };

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'Parental Burnout', score: totalScore, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#1e293b' }}>Parental Burnout Assessment</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Indicate how frequently the following statements apply to you.</p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500', color: '#334155' }}>{index + 1}. {q}</p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="0">Never</option>
            <option value="1">At least a few times a year</option>
            <option value="2">At least once a month</option>
            <option value="3">Several times a month</option>
            <option value="4">Once a week</option>
            <option value="5">Several times a week</option>
            <option value="6">Every day</option>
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

export default ParentalBurnout;