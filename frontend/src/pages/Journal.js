import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function Journal({ user }) {
  const [note, setNote] = useState('');
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Wrap fetchEntries in useCallback to satisfy ESLint and prevent re-renders
  const fetchEntries = useCallback(async () => {
    try {
      const res = await fetch(`http://127.0.0.1:5001/api/journals/user/${user.id}`);
      const data = await res.json();
      setEntries(data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [user.id]); // Only re-create if the user ID changes

  // 2. useEffect now safely includes fetchEntries in the dependency array
  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!note.trim()) return;

    try {
      const res = await fetch('http://127.0.0.1:5001/api/journals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, note }),
      });

      if (res.ok) {
        setNote('');
        fetchEntries(); // Refresh the list
      }
    } catch (err) {
      alert("Failed to save entry. Is the backend on 5001?");
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <h2 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '10px' }}>Mood Journal</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Your private space to decode your thoughts.</p>

      {/* --- INPUT SECTION --- */}
      <div className="question-block" style={{ marginBottom: '50px' }}>
        <form onSubmit={handleSubmit}>
          <textarea
            placeholder="What's on your mind? (AI will analyze this for your Pulse Chart)"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            style={{ height: '150px', marginBottom: '20px', resize: 'none' }}
          />
          <button type="submit" style={{ width: '100%' }}>Securely Save Entry 🔒</button>
        </form>
      </div>

      {/* --- HISTORY SECTION --- */}
      <h3 style={{ fontWeight: '800', marginBottom: '25px' }}>Past Reflections</h3>
      
      {loading ? (
        <p>Loading your history...</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AnimatePresence>
            {entries.map((entry) => (
              <motion.div
                key={entry._id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                style={{ 
                  background: 'var(--bg-card)', 
                  padding: '25px', 
                  borderRadius: '24px', 
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-premium)'
                }}
              >
                <p style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary)', marginBottom: '10px', textTransform: 'uppercase' }}>
                  {new Date(entry.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <p style={{ margin: 0, lineHeight: '1.6', color: 'var(--text-main)' }}>{entry.note}</p>
              </motion.div>
            ))}
          </AnimatePresence>
          {entries.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No entries yet. Start writing to see your emotional patterns!</p>}
        </div>
      )}
    </motion.div>
  );
}

export default Journal;