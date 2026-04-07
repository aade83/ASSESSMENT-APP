import React, { useState } from 'react';
import { motion } from 'framer-motion';

function MindfulnessPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);

  // Simplified player logic for a clean build
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ textAlign: 'center', padding: '50px' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '900', marginBottom: '20px' }}>Audio Sanctuary</h2>
      <div className="question-block" style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ fontSize: '60px', marginBottom: '20px' }}>{isPlaying ? '🎧' : '🔇'}</div>
        <button 
          onClick={() => setIsPlaying(!isPlaying)}
          style={{ width: '100%', background: isPlaying ? '#ef4444' : 'var(--primary)' }}
        >
          {isPlaying ? 'STOP SESSION' : 'START NATURE SOUNDS'}
        </button>
      </div>
    </motion.div>
  );
}

export default MindfulnessPlayer;