import React, { useState } from 'react';
import TherapistReferral from './TherapistReferral';
import { motion } from 'framer-motion';

const questions = [
  "Feeling nervous, anxious, or on edge",
  "Not being able to stop or control worrying",
  "Worrying too much about different things",
  "Trouble relaxing",
  "Being so restless that it is hard to sit still",
  "Becoming easily annoyed or irritable",
  "Feeling afraid, as if something awful might happen"
];

function GAD7({ user }) {
  const [answers, setAnswers] = useState(Array(7).fill(0));
  const [result, setResult] = useState(null);
  // NEW: Added score state so it's accessible everywhere in the component
  const [score, setScore] = useState(0);

  const handleSelect = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    const totalScore = answers.reduce((a, b) => a + b, 0);
    setScore(totalScore); // Save the totalScore into our component state
    
    let currentResult = {};
    if (totalScore <= 4) currentResult = { category: "Minimal Anxiety", text: "Your scores suggest you're feeling relatively calm lately." };
    else if (totalScore <= 9) currentResult = { category: "Mild Anxiety", text: "You might be carrying some extra worry on your shoulders right now." };
    else if (totalScore <= 14) currentResult = { category: "Moderate Anxiety", text: "It seems like worry is starting to take up a significant amount of your energy." };
    else currentResult = { category: "Severe Anxiety", text: "Things feel very heavy right now. This is a sign to prioritize your peace and seek support." };

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        userId: user.id, 
        assessmentName: 'GAD-7 Anxiety', 
        score: totalScore, 
        category: currentResult.category 
      })
    }).catch(err => console.error(err));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 style={{ color: '#0f172a', fontWeight: '800' }}>Anxiety Screening (GAD-7)</h2>
      <p style={{ color: '#64748b', marginBottom: '30px' }}>Over the last 2 weeks, how often have you been bothered by the following problems?</p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '600' }}>{index + 1}. {q}</p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="0">Not at all</option>
            <option value="1">Several days</option>
            <option value="2">More than half the days</option>
            <option value="3">Nearly every day</option>
          </select>
        </div>
      ))}

      <button onClick={calculateScore} style={{ width: '100%', padding: '16px' }}>
        See Results & Save
      </button>

      {result && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          animate={{ opacity: 1, scale: 1 }} 
          style={{ marginTop: '40px' }}
        >
          <div className="result-box">
            <h3>{result.category}</h3>
            <p>{result.text}</p>
          </div>
          
          {/* FIXED: Using 'score' from the state instead of 'totalScore' */}
          {score > 4 && (
            <TherapistReferral user={user} assessmentName="GAD-7 Anxiety" />
          )}
        </motion.div>
      )}
    </motion.div>
  );
}

export default GAD7;