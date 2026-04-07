import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const noteColors = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#8b5cf6', '#06b6d4'];

function WallOfHope() {
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState('');
  const [showInput, setShowInput] = useState(false);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = () => {
    fetch('http://127.0.0.1:5001/api/messages')
      .then(res => res.json())
      .then(data => setMessages(data));
  };

  const handlePost = async (e) => {
    e.preventDefault();
    if (!newMsg.trim()) return;

    const randomColor = noteColors[Math.floor(Math.random() * noteColors.length)];
    
    await fetch('http://127.0.0.1:5001/api/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newMsg, color: randomColor })
    });

    setNewMsg('');
    setShowInput(false);
    fetchMessages();
  };

  const likeMsg = async (id) => {
    await fetch(`http://127.0.0.1:5001/api/messages/like/${id}`, { method: 'PUT' });
    fetchMessages();
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '10px' }}>Wall of Hope</h2>
        <p style={{ color: 'var(--text-muted)' }}>Anonymous notes from the community. You are not alone.</p>
        
        <button 
          onClick={() => setShowInput(!showInput)}
          style={{ marginTop: '20px', background: '#6366f1', borderRadius: '100px' }}
        >
          {showInput ? 'Cancel' : 'Post a Note'}
        </button>
      </div>

      <AnimatePresence>
        {showInput && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            style={{ overflow: 'hidden', marginBottom: '40px' }}
          >
            <div style={{ background: 'var(--bg-card)', padding: '30px', borderRadius: '24px', border: '1px solid var(--border-color)', maxWidth: '500px', margin: '0 auto' }}>
              <textarea 
                placeholder="Write a message of hope..."
                value={newMsg} onChange={(e) => setNewMsg(e.target.value)}
                maxLength={120}
                style={{ width: '100%', height: '100px', background: 'var(--input-bg)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '16px', padding: '15px', resize: 'none', outline: 'none' }}
              />
              <button onClick={handlePost} style={{ width: '100%', marginTop: '15px' }}>Spread Hope</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ 
        columnCount: 'auto', columnWidth: '280px', columnGap: '20px', width: '100%' 
      }}>
        {messages.map(msg => (
          <motion.div 
            key={msg._id} layout initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            style={{ 
              breakInside: 'avoid', marginBottom: '20px', background: msg.color, 
              padding: '25px', borderRadius: '24px', color: 'white', position: 'relative'
            }}
          >
            <p style={{ margin: 0, fontSize: '1.1rem', fontWeight: '600', lineHeight: '1.5' }}>"{msg.text}"</p>
            <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '12px', opacity: 0.8 }}>{new Date(msg.date).toLocaleDateString()}</span>
              <button 
                onClick={() => likeMsg(msg._id)}
                style={{ background: 'rgba(255,255,255,0.2)', padding: '5px 12px', fontSize: '14px', boxShadow: 'none' }}
              >
                ❤️ {msg.likes}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default WallOfHope;