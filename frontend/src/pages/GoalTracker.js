import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function GoalTracker({ user }) {
  const [goals, setGoals] = useState(null);
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (user?.id) {
      fetch(`http://127.0.0.1:5001/api/goals/${user.id}/${today}`)
        .then(res => res.json())
        .then(data => setGoals(data));
    }
  }, [user, today]);

  const toggleGoal = async (taskId) => {
    const response = await fetch('http://127.0.0.1:5001/api/goals/toggle', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: user.id, date: today, taskId })
    });
    const updated = await response.json();
    setGoals(updated);
  };

  if (!goals) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading your daily wins...</div>;

  const completedCount = goals.checklist.filter(g => g.completed).length;
  const progress = (completedCount / goals.checklist.length) * 100;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '10px' }}>Daily Micro-Wins</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Small habits lead to big shifts in well-being.</p>

      {/* Progress Bar */}
      <div style={{ background: 'var(--bg-card)', padding: '30px', borderRadius: '24px', border: '1px solid var(--border-color)', marginBottom: '30px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span style={{ fontWeight: '700' }}>Daily Completion</span>
          <span style={{ color: '#6366f1', fontWeight: '800' }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ width: '100%', height: '100px', background: 'var(--bg-app)', borderRadius: '12px', overflow: 'hidden', position: 'relative' }}>
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            style={{ height: '100%', background: 'linear-gradient(90deg, #6366f1, #a855f7)' }}
          />
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', color: progress > 50 ? 'white' : 'var(--text-main)', fontWeight: '800' }}>
            {completedCount} of {goals.checklist.length} Tasks
          </div>
        </div>
      </div>

      {/* Checklist */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <AnimatePresence>
          {goals.checklist.map((item) => (
            <motion.div 
              key={item._id}
              onClick={() => toggleGoal(item._id)}
              whileTap={{ scale: 0.98 }}
              style={{ 
                background: item.completed ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-card)',
                padding: '25px', borderRadius: '20px', border: `1px solid ${item.completed ? '#10b981' : 'var(--border-color)'}`,
                display: 'flex', alignItems: 'center', gap: '20px', cursor: 'pointer', transition: 'all 0.3s'
              }}
            >
              <div style={{ 
                width: '30px', height: '30px', borderRadius: '10px', 
                border: '2px solid #6366f1', display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: item.completed ? '#6366f1' : 'transparent', color: 'white'
              }}>
                {item.completed && "✓"}
              </div>
              <span style={{ 
                fontSize: '1.1rem', fontWeight: '600', 
                textDecoration: item.completed ? 'line-through' : 'none',
                color: item.completed ? 'var(--text-muted)' : 'var(--text-main)'
              }}>
                {item.task}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default GoalTracker;