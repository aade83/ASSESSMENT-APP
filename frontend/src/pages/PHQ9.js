import React, { useState } from 'react';

const questions = [
  "Little interest or pleasure in doing things", "Feeling down, depressed, or hopeless",
  "Trouble falling or staying asleep, or sleeping too much", "Feeling tired or having little energy",
  "Poor appetite or overeating", "Feeling bad about yourself — or that you are a failure",
  "Trouble concentrating on things, such as reading", "Moving or speaking so slowly that other people could have noticed",
  "Thoughts that you would be better off dead or of hurting yourself in some way"
];

function PHQ9() {
  const [answers, setAnswers] = useState(Array(9).fill(0));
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
    if (totalScore <= 4) currentResult = { category: "Feeling Mostly Okay", text: "Your responses suggest that you’re generally feeling okay right now." };
    else if (totalScore <= 9) currentResult = { category: "Early Low Mood", text: "You may be experiencing some low mood, reduced interest, or emotional heaviness at times." };
    else if (totalScore <= 14) currentResult = { category: "Noticeable Low Mood", text: "It looks like you’ve been experiencing a more consistent sense of low mood or reduced interest." };
    else if (totalScore <= 19) currentResult = { category: "Heavy Emotional Load", text: "Right now, things may feel quite heavy. Low mood, fatigue, or loss of interest may be more persistent." };
    else currentResult = { category: "Severe Low Mood", text: "It seems like you may be going through a very difficult time right now." };

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'PHQ-9 Depression', score: totalScore, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#1e293b' }}>PHQ-9 Depression Assessment</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Over the last 2 weeks, how often have you been bothered by any of the following problems?</p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500', color: '#334155' }}>{index + 1}. {q}</p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="0">Not at all</option>
            <option value="1">Several days</option>
            <option value="2">More than half the days</option>
            <option value="3">Nearly every day</option>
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

export default PHQ9;