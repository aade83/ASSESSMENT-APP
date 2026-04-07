import React, { useState } from 'react';

const questions = [
  "My friends expect me to be constantly available online.", "On top of the other things I must do, keeping up with notifications is a chore.",
  "I am nervous about how people will respond to my posts and photos.", "I feel socially unavailable when I do not have my phone.",
  "I fear my friends are having more rewarding experiences than me.", "I have to check too many notifications.",
  "I must have my phone with me to know what is going on.", "For my friends, it is important that I am constantly available online.",
  "I feel anxious about how others will respond when I share a new photo on social media.", "I fear that others have more rewarding experiences than me.",
  "I feel overwhelmed with the flow of messages/notifications on my phone.", "I feel lost or “naked” without my phone.",
  "I get worried when I find out my friends are having fun without me.", "It feels like there is always a reminder (e.g., a flashing light) that there is some message I need to attend to.",
  "I am constantly checking my phone for messages/notifications.", "Most of my friends approve of me being constantly available online.",
  "I feel nervous after I share a post or photo to see how others responded to it.", "I feel a social obligation to be constantly available online.",
  "I feel stress because I must sift through many unimportant notifications.", "I put a lot of effort into composing messages and posts I share online.",
  "I get anxious when I don’t know what my friends are up to.", "I put a lot of effort into creating a photo that others will approve of.",
  "I spend too much time responding to notifications/messages.", "I feel nervous about how others will respond when I post new updates."
];

function DigitalStress() {
  const [answers, setAnswers] = useState(Array(24).fill(1));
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
    // Scoring logic adapted for 24 items (Scale 1-5)
    if (totalScore <= 48) {
      currentResult = { category: "Low Digital Stress | Balanced Use", text: "Your digital habits seem to be working well for you. You’re able to stay connected without feeling constantly pulled or overwhelmed." };
    } else if (totalScore <= 72) {
      currentResult = { category: "Moderate Digital Stress | Growing Pressure", text: "You might be starting to feel some pressure from being constantly connected. There may be moments where you feel the need to check your phone frequently." };
    } else if (totalScore <= 96) {
      currentResult = { category: "High Digital Stress | Overload & Fatigue", text: "It looks like being constantly connected may be starting to feel overwhelming. You might feel mentally tired or distracted." };
    } else {
      currentResult = { category: "Severe Digital Stress | Always ‘On’ & Drained", text: "Right now, it may feel like you’re always “on.” Your mind may stay connected even when you’re not actively using your phone." };
    }

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'Digital Stress Scale', score: totalScore, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#0f172a', fontWeight: '800' }}>Digital Stress Scale (DSS)</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>How frequently have you felt this way over the past 7 days? </p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500' }}>{index + 1}. {q} </p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="1">Never</option>
            <option value="2">Rarely</option>
            <option value="3">Sometimes</option>
            <option value="4">Often</option>
            <option value="5">Always</option>
          </select>
        </div>
      ))}
      <button onClick={calculateScore}>Get Results & Save</button>
      {result && (
        <div className="result-box">
          <h3>{result.category}</h3>
          <p>{result.text} </p>
        </div>
      )}
    </div>
  );
}

export default DigitalStress;