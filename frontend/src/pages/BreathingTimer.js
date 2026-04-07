import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const techniques = {
  box: { name: "Box Breathing", pattern: [4, 4, 4, 4], labels: ["Inhale", "Hold", "Exhale", "Hold"], color: "#6366f1" },
  relax: { name: "4-7-8 Relax", pattern: [4, 7, 8], labels: ["Inhale", "Hold", "Exhale"], color: "#10b981" },
};

function BreathingTimer({ user }) {
  const [type, setType] = useState('box');
  const [isActive, setIsActive] = useState(false);
  const [phase, setPhase] = useState(0);
  const [timeLeft, setTimeLeft] = useState(techniques['box'].pattern[0]);
  const [sessionDuration, setSessionDuration] = useState(0);

  // Stop and log the session
  const stopAndLog = useCallback(async () => {
    setIsActive(false);
    if (sessionDuration > 10) { // Only log sessions longer than 10 seconds
      await fetch('http://127.0.0.1:5001/api/breathing/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId: user.id, 
          technique: techniques[type].name, 
          durationSeconds: sessionDuration 
        })
      });
      alert(`Session Logged: ${sessionDuration} seconds of ${techniques[type].name}.`);
      setSessionDuration(0);
    }
  }, [user.id, sessionDuration, type]);

  useEffect(() => {
    let timer;
    if (isActive) {
      timer = setInterval(() => {
        setSessionDuration(prev => prev + 1);
        setTimeLeft((prev) => {
          if (prev <= 1) {
            const nextPhase = (phase + 1) % techniques[type].pattern.length;
            setPhase(nextPhase);
            return techniques[type].pattern[nextPhase];
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive, phase, type]);

  const currentLabel = techniques[type].labels[phase];
  const currentColor = techniques[type].color;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ textAlign: 'center', padding: '40px 20px' }}>
      <h2 style={{ fontSize: '2rem', fontWeight: '800', marginBottom: '10px' }}>Breathing Space</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>{isActive ? `Session Time: ${sessionDuration}s` : 'Ready to begin your practice?'}</p>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '50px' }}>
        {Object.keys(techniques).map((key) => (
          <button 
            key={key}
            onClick={() => { setType(key); setIsActive(false); }}
            style={{ 
              background: type === key ? currentColor : 'var(--bg-card)', 
              color: type === key ? 'white' : 'var(--text-main)',
              padding: '10px 20px', fontSize: '14px', borderRadius: '100px',
              border: '1px solid var(--border-color)', boxShadow: 'none'
            }}
          >
            {techniques[key].name}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <AnimatePresence>
          {isActive && (
            <motion.div
              animate={{ 
                scale: currentLabel === "Inhale" ? 1.5 : currentLabel === "Exhale" ? 1 : 1.2,
                opacity: [0.2, 0.4, 0.2]
              }}
              transition={{ duration: techniques[type].pattern[phase], ease: "easeInOut" }}
              style={{ position: 'absolute', width: '200px', height: '200px', borderRadius: '50%', background: currentColor, filter: 'blur(40px)' }}
            />
          )}
        </AnimatePresence>

        <motion.div
          animate={{ scale: !isActive ? 1 : (currentLabel === "Inhale" ? 1.4 : currentLabel === "Exhale" ? 1 : 1.4) }}
          transition={{ duration: isActive ? techniques[type].pattern[phase] : 0.5, ease: "easeInOut" }}
          style={{ 
            width: '200px', height: '200px', borderRadius: '50%', 
            background: 'var(--bg-card)', border: `4px solid ${currentColor}`,
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            zIndex: 1, boxShadow: 'var(--shadow-sm)', backdropFilter: 'blur(10px)'
          }}
        >
          <span style={{ fontSize: '24px', fontWeight: '800', color: currentColor }}>{isActive ? timeLeft : ''}</span>
          <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>{isActive ? currentLabel : 'Ready?'}</span>
        </motion.div>
      </div>

      <button 
        onClick={isActive ? stopAndLog : () => setIsActive(true)}
        style={{ marginTop: '60px', width: '220px', background: isActive ? '#ef4444' : currentColor }}
      >
        {isActive ? 'Stop & Log Session' : 'Start Practice'}
      </button>
    </motion.div>
  );
}

export default BreathingTimer;