import React, { useState } from 'react';

const symptoms = [
  "Anger/irritability", "Anxiety/tension", "Tearful/Increased sensitivity to rejection", "Depressed mood/hopelessness",
  "Decreased interest in work activities", "Decreased interest in home activities", "Decreased interest in social activities",
  "Difficulty concentrating", "Fatigue/lack of energy", "Overeating/food cravings", "Insomnia",
  "Hypersomnia (needing more sleep)", "Feeling overwhelmed or out of control", "Physical symptoms: breast tenderness, headaches, bloating, weight gain"
];

const functional = [
  "Your work efficiency or productivity", "Your relationships with coworkers", "Your relationships with your family",
  "Your social life activities", "Your home responsibilities"
];

function PMDD() {
  // Total 19 questions (14 symptoms + 5 functional)
  const [answers, setAnswers] = useState(Array(19).fill(0));
  const [result, setResult] = useState(null);

  const handleSelect = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    let hasSevereCore = false;
    let hasModCore = false;
    let totalModSev = 0;
    let hasSevereFunc = false;
    let hasModFunc = false;

    // Evaluate Core Symptoms (Items 1-4, array index 0-3)
    for (let i = 0; i < 4; i++) {
      if (answers[i] === 3) hasSevereCore = true;
      if (answers[i] >= 2) hasModCore = true;
    }

    // Evaluate All Symptoms (Items 1-14, array index 0-13)
    for (let i = 0; i < 14; i++) {
      if (answers[i] >= 2) totalModSev++;
    }

    // Evaluate Functional Impairment (Items A-E, array index 14-18)
    for (let i = 14; i < 19; i++) {
      if (answers[i] === 3) hasSevereFunc = true;
      if (answers[i] >= 2) hasModFunc = true;
    }

    let currentResult = {};
    
    // Strict PMDD Criteria
    if (hasSevereCore && totalModSev >= 4 && hasSevereFunc) {
      currentResult = { category: "PMDD Pattern (Screen Positive)", text: "Your responses suggest a strong and recurring pattern of premenstrual symptoms that may be significantly affecting your daily life." };
    } 
    // Mild-Moderate Criteria
    else if (hasModCore && totalModSev >= 4 && hasModFunc && !hasSevereCore && !hasSevereFunc) {
      currentResult = { category: "Mild–Moderate PMS Pattern", text: "You might be noticing some emotional or physical changes before your period. These may not be constant, but can feel noticeable." };
    }
    // Clinically Significant (Between Mild and PMDD)
    else if (totalModSev >= 2 && hasModFunc) {
      currentResult = { category: "Clinically Significant PMS Pattern", text: "It looks like your symptoms follow a noticeable pattern before your period and may be affecting your mood, energy, or functioning." };
    }
    // Minimal
    else {
      currentResult = { category: "Minimal / No Significant PMS Pattern", text: "Your responses don’t suggest a strong pattern of premenstrual changes right now." };
    }

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'PMDD Screen', score: totalModSev, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#1e293b' }}>Premenstrual Symptoms Screening (PSST)</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Do you experience the following symptoms which start before your period and stop within a few days of bleeding?</p>
      
      <h4 style={{ color: '#334155' }}>Symptoms</h4>
      {symptoms.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500', color: '#334155' }}>{index + 1}. {q}</p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="0">Not at all</option><option value="1">Mild</option>
            <option value="2">Moderate</option><option value="3">Severe</option>
          </select>
        </div>
      ))}

      <h4 style={{ color: '#334155', marginTop: '30px' }}>Have your symptoms interfered with:</h4>
      {functional.map((q, index) => (
        <div key={index + 14} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500', color: '#334155' }}>{q}</p>
          <select onChange={(e) => handleSelect(index + 14, e.target.value)}>
            <option value="0">Not at all</option><option value="1">Mild</option>
            <option value="2">Moderate</option><option value="3">Severe</option>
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

export default PMDD;