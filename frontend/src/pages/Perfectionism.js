import React, { useState } from 'react';

const questions = [
  "My parents set very high standards for me.", "Organization is very important to me.", "As a child, I was punished for doing things less than perfect.",
  "If I do not set the highest standards for myself, I am likely to end up a second-rate person.", "My parents never tried to understand my mistakes.",
  "It is important to me that I be thoroughly competent in everything I do.", "I am a neat person.", "I try to be an organized person.",
  "If I fail at work/school, I am a failure as a person.", "I should be upset if I make a mistake.", "My parents wanted me to be the best at everything.",
  "I set higher goals than most people.", "If someone does a task at work/school better than I, then I feel like I failed the whole task.",
  "If I fail partly, it is as bad as being a complete failure.", "Only outstanding performance is good enough in my family.",
  "I am very good at focusing my efforts on attaining a goal.", "Even when I do something very carefully, I often feel that it is not quite right.",
  "I hate being less than the best at things.", "I have extremely high goals.", "My parents have expected excellence from me.",
  "People will probably think less of me if I make a mistake.", "I never felt like I could meet my parents' expectations.",
  "If I do not do as well as other people, it means I am an inferior human being.", "Other people seem to accept lower standards from themselves than I do.",
  "If I do not do well all the time, people will not respect me.", "My parents have always had higher expectations for my future than I have.",
  "I try to be a neat person.", "I usually have doubts about the simple everyday things I do.", "Neatness is very important to me.",
  "I expect higher performance in my daily tasks than most people.", "I am an organized person.",
  "I tend to get behind in my work because I repeat things over and over.", "It takes me a long time to do something “right.”",
  "The fewer mistakes I make, the more people will like me.", "I never felt like I could meet my parents’ standards."
];

function Perfectionism() {
  const [answers, setAnswers] = useState(Array(35).fill(1));
  const [result, setResult] = useState(null);

  const handleSelect = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = parseInt(value);
    setAnswers(newAnswers);
  };

  const calculateScore = () => {
    // Subscales as per document: Organization items (2, 7, 8, 27, 29, 31) are excluded from total 
    const orgIndices = [1, 6, 7, 26, 28, 30]; 
    let totalScore = 0;
    
    answers.forEach((ans, index) => {
      if (!orgIndices.includes(index)) {
        totalScore += ans;
      }
    });

    let currentResult = {};
    if (totalScore <= 58) currentResult = { category: "Balanced Standards", text: "You seem to hold yourself to meaningful standards, while also allowing space for flexibility." };
    else if (totalScore <= 87) currentResult = { category: "Rising Perfectionism", text: "You may be carrying a mix of expectations, both from yourself and what you feel others expect from you." };
    else if (totalScore <= 116) currentResult = { category: "High Perfectionism", text: "It looks like there’s quite a bit of pressure both from within and possibly from internalized expectations." };
    else currentResult = { category: "Intense Perfectionism", text: "Right now, it seems like a lot of pressure is coming from multiple directions: your own high standards and expectations from others." };

    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'Perfectionism Scale', score: totalScore, category: currentResult.category })
    }).then(() => alert("Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#0f172a', fontWeight: '800' }}>Perfectionism Patterns</h2>
      <p style={{ color: '#64748b', marginBottom: '25px' }}>Explore how high standards and expectations affect your daily life. </p>
      
      {questions.map((q, index) => (
        <div key={index} className="question-block">
          <p style={{ marginBottom: '8px', fontWeight: '500' }}>{index + 1}. {q} </p>
          <select onChange={(e) => handleSelect(index, e.target.value)}>
            <option value="1">Strongly Disagree</option>
            <option value="2">Disagree</option>
            <option value="3">Neither Agree nor Disagree</option>
            <option value="4">Agree</option>
            <option value="5">Strongly Agree</option>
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

export default Perfectionism;