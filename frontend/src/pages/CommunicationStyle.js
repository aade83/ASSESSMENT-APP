import React, { useState } from 'react';

const questions = [
  "I like action.", "I deal with problems in a systematic way.", "I believe that teams are more effective than individuals.", "I enjoy innovation very much.",
  "I am more interested in the future than in the past.", "I enjoy working with people.", "I like to attend well-organized group meetings.", "Deadlines are important for me.",
  "I cannot stand procrastination.", "I believe that new ideas have to be tested before being used.", "I enjoy the stimulation of interaction with others.", "I am always looking for new possibilities.",
  "I want to set up my own objectives.", "When I start something, I go through until the end.", "I basically try to understand other people's emotions.", "I do challenge people around me.",
  "I look forward to receiving feedback on my performance.", "I find the step-by-step approach very effective.", "I think I am good at reading people.", "I like creative problem solving.",
  "I extrapolate and project all the time.", "I am sensitive to others' needs.", "Planning is the key to success.", "I become impatient with long deliberations.",
  "I am cool under pressure.", "I value experience very much.", "I listen to people.", "People say that I am a fast thinker.",
  "Cooperation is a key word for me.", "I use logical methods to test alternatives.", "I like to handle several projects at the same time.", "I always question myself.",
  "I learn by doing.", "I believe that my head rules my heart.", "I can predict how others may react to a certain action.", "I do not like details.",
  "Analysis should always precede action.", "I am able to assess the climate of a group.", "I have a tendency to start things and not finish them up.", "I perceive myself as decisive.",
  "I search for challenging tasks.", "I rely on observation and data.", "I can express my feelings openly.", "I like to design new projects.",
  "I enjoy reading very much.", "I perceive myself as a facilitator.", "I like to focus on one issue at a time.", "I like to achieve.",
  "I enjoy learning about others.", "I like variety.", "Facts speak for themselves.", "I use my imagination as much as possible.",
  "I am impatient with long, slow assignments.", "My mind never stops working.", "Key decisions have to be made in a cautious way.", "I strongly believe that people need each other to get work done.",
  "I usually make decisions without thinking too much.", "Emotions create problems.", "I like to be liked by others.", "I can put two and two together very quickly.",
  "I try out my new ideas on people.", "I believe in the scientific approach.", "I like to get things done.", "Good relationships are essential.",
  "I am impulsive.", "I accept differences in people.", "Communicating with people is an end in itself.", "I like to be intellectually stimulated.",
  "I like to organize.", "I usually jump from one task to another.", "Talking and working with people is a creative art.", "Self-actualization is a key word for me.",
  "I enjoy playing with ideas.", "I dislike wasting my time.", "I enjoy doing what I am good at.", "I learn by interacting with others.",
  "I find abstractions interesting and enjoyable.", "I am patient with details.", "I like brief, to-the-point reports.", "I am confident when I deal with people."
];

// Mapping questions to styles (Indices from the 80-question inventory)
const styleMap = {
  Energizer: [0, 7, 8, 12, 16, 23, 25, 30, 32, 39, 40, 47, 49, 52, 56, 62, 64, 69, 73, 78],
  Systemizer: [1, 6, 9, 13, 17, 22, 24, 29, 33, 36, 41, 46, 50, 54, 57, 61, 65, 68, 74, 77],
  Associator: [2, 5, 10, 14, 18, 21, 26, 28, 34, 37, 42, 45, 48, 55, 58, 63, 66, 70, 75, 79],
  Innovator: [3, 4, 11, 15, 19, 20, 27, 31, 35, 38, 43, 44, 51, 53, 59, 60, 67, 71, 72, 76]
};

function CommunicationStyle() {
  const [selected, setSelected] = useState([]);
  const [result, setResult] = useState(null);

  const toggleSelection = (index) => {
    if (selected.includes(index)) {
      setSelected(selected.filter(i => i !== index));
    } else {
      setSelected([...selected, index]);
    }
  };

  const calculateStyle = () => {
    let scores = { Energizer: 0, Systemizer: 0, Associator: 0, Innovator: 0 };
    
    selected.forEach(index => {
      for (let style in styleMap) {
        if (styleMap[style].includes(index)) scores[style]++;
      }
    });

    const dominant = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    
    // Logic from your document
    const interpretations = {
      Energizer: { category: "Style 1 | Energizer", text: "You tend to communicate in a direct, fast-paced, and results-oriented manner. You are likely focused on action and efficiency." },
      Systemizer: { category: "Style 2 | Systemizer", text: "You tend to communicate in a logical, structured, and detail-oriented way. You prefer facts and organized information." },
      Associator: { category: "Style 3 | Associator", text: "You tend to communicate in a relationship-oriented, warm, and empathetic manner. You value connection and harmony." },
      Innovator: { category: "Style 4 | Innovator", text: "You tend to communicate in a creative, idea-driven, and big-picture-oriented way. You focus on possibilities and innovation." }
    };

    const currentResult = interpretations[dominant];
    setResult(currentResult);

    fetch('http://127.0.0.1:5001/api/save-result', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ assessmentName: 'Communication Style', score: selected.length, category: currentResult.category })
    }).then(() => alert("Assessment Saved!")).catch(err => console.error(err));
  };

  return (
    <div>
      <h2 style={{ color: '#0f172a', fontWeight: '800' }}>Communication Style Assessment</h2>
      <p style={{ color: '#64748b', marginBottom: '30px' }}>Select all statements that honestly describe your style of interacting with others.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '10px', marginBottom: '30px' }}>
        {questions.map((q, index) => (
          <div key={index} 
            onClick={() => toggleSelection(index)}
            style={{ 
              padding: '15px', borderRadius: '12px', border: '1px solid #e2e8f0', cursor: 'pointer',
              background: selected.includes(index) ? '#f0f9ff' : 'white',
              borderColor: selected.includes(index) ? '#0ea5e9' : '#e2e8f0',
              transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '10px'
            }}>
            <div style={{ width: '18px', height: '18px', border: '2px solid #0ea5e9', borderRadius: '4px', background: selected.includes(index) ? '#0ea5e9' : 'transparent' }}></div>
            <span style={{ fontSize: '14px', fontWeight: '500', color: '#334155' }}>{q}</span>
          </div>
        ))}
      </div>

      <div style={{ position: 'sticky', bottom: '20px', textAlign: 'center' }}>
        <button onClick={calculateStyle} style={{ padding: '16px 40px', fontSize: '18px' }}>
          Discover My Style ({selected.length} Selected)
        </button>
      </div>

      {result && (
        <div className="result-box" style={{ marginTop: '40px' }}>
          <h3>{result.category}</h3>
          <p>{result.text}</p>
        </div>
      )}
    </div>
  );
}

export default CommunicationStyle;