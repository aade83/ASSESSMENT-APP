import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Chatbot from './Chatbot';
import SafeSpace from './SafeSpace'; 
import { motion } from 'framer-motion';

function Home({ user }) {
  const [latestResult, setLatestResult] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (user?.id) {
      // Updated to 5001 for Mac stability
      fetch(`http://127.0.0.1:5001/api/results/user/${user.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.length > 0) {
            const sorted = data.sort((a, b) => new Date(b.dateTaken) - new Date(a.dateTaken));
            setLatestResult(sorted[0]);
          }
        });
    }
  }, [user?.id]);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const rituals = [
    { name: 'Daily Goals', path: '/goals', color: '#10b981', icon: '🎯', desc: 'Your daily win checklist.' },
    { name: 'Mood Journal', path: '/journal', color: '#ec4899', icon: '✍️', desc: 'Log thoughts and emotions.' },
    { name: 'Resource Library', path: '/library', color: '#8b5cf6', icon: '📚', desc: 'Expert articles & guides.' },
    { name: 'Mind Profile', path: '/insights', color: '#6366f1', icon: '📈', desc: 'Your holistic health shape.' },
    { name: 'Breathing Space', path: '/breathe', color: '#06b6d4', icon: '🌬️', desc: 'Calm your nervous system.' },
    { name: 'Audio Sanctuary', path: '/audio', color: '#60a5fa', icon: '🎧', desc: 'Nature sounds and focus.' },
    { name: 'Wall of Hope', path: '/wall', color: '#f59e0b', icon: '🤝', desc: 'Community encouragement.' },
    { name: 'Emergency Help', path: '/sos', color: '#ef4444', icon: '🆘', desc: 'Immediate crisis support.' },
  ];

  const assessments = [
    { name: 'Schedule Session', path: '/book', color: '#4f46e5', desc: 'Professional consultation.' },
    { name: 'Stress Scale', path: '/stress', color: '#6366f1', desc: 'Measure daily emotional load.' },
    { name: 'GAD-7 Anxiety', path: '/gad7', color: '#f59e0b', desc: 'Screen for anxiety patterns.' },
    { name: 'PHQ-9 Depression', path: '/phq9', color: '#ec4899', desc: 'Evaluate mood & energy.' },
    { name: 'Insomnia Index', path: '/insomnia', color: '#06b6d4', desc: 'Check your sleep quality.' },
    { name: 'Parental Burnout', path: '/parental', color: '#e11d48', desc: 'Assess parenting fatigue.' },
    { name: 'Work Burnout', path: '/oldenburg', color: '#d97706', desc: 'Measure work exhaustion.' },
    { name: 'PMDD Screen', path: '/pmdd', color: '#8b5cf6', desc: 'Track premenstrual shifts.' },
    { name: 'Communication Style', path: '/communication', color: '#10b981', desc: 'Interaction styles.' },
    { name: 'Digital Stress', path: '/digital-stress', color: '#3b82f6', desc: 'Screen time impact.' },
    { name: 'Perfectionism', path: '/perfectionism', color: '#f43f5e', desc: 'Explore high-standard patterns.' },
    { name: 'Teen ADHD Check', path: '/adhd-check', color: '#ef4444', desc: 'Track adolescent focus.' }
  ];

  const isSevere = latestResult?.category?.toLowerCase().includes('severe');

  let welcomeMessage = "How are you navigating your world today?";
  if (latestResult) {
    const name = latestResult.assessmentName.toLowerCase();
    const category = latestResult.category.toLowerCase();
    if (category.includes('severe') || category.includes('moderate')) {
      if (name.includes('anxiety')) welcomeMessage = "Take a moment to center yourself.";
      else if (name.includes('depression')) welcomeMessage = "We are here with you today.";
      else if (name.includes('burnout')) welcomeMessage = "Let's focus on restoration today.";
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <SafeSpace latestResult={latestResult} />

      {isSevere && (
        <motion.div 
          initial={{ y: -50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
          style={{ background: '#ef4444', padding: '20px', borderRadius: '20px', color: 'white', marginBottom: '40px', textAlign: 'center', fontWeight: '800', boxShadow: '0 15px 30px rgba(239, 68, 68, 0.2)' }}
        >
          ⚠️ Support is available. Your latest check-in suggests high distress.
          <Link to="/sos" style={{ color: 'white', textDecoration: 'underline', marginLeft: '10px' }}>Talk to someone now.</Link>
        </motion.div>
      )}

      <section style={{ marginBottom: '40px', marginTop: '20px' }}>
        <motion.h2 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '10px' }}>
          Hello, {user?.name || 'Friend'}
        </motion.h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.3rem', fontWeight: '500' }}>{welcomeMessage}</p>
      </section>

      <section style={{ marginBottom: '60px', position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>Daily Rituals</h3>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={() => scroll('left')} style={{ background: 'var(--bg-card)', color: 'var(--text-main)', border: '1px solid var(--border-color)', padding: '10px 15px', borderRadius: '50%', cursor: 'pointer' }}>←</button>
            <button onClick={() => scroll('right')} style={{ background: 'var(--bg-card)', color: 'var(--text-main)', border: '1px solid var(--border-color)', padding: '10px 15px', borderRadius: '50%', cursor: 'pointer' }}>→</button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          style={{ display: 'flex', gap: '20px', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none', msOverflowStyle: 'none', paddingBottom: '10px' }}
          className="no-scrollbar"
        >
          {rituals.map((r, i) => (
            <Link key={i} to={r.path} style={{ textDecoration: 'none', scrollSnapAlign: 'start' }}>
              <motion.div 
                whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                style={{ 
                  width: '240px', background: 'var(--bg-card)', padding: '30px', borderRadius: '30px', 
                  border: '1px solid var(--border-color)', backdropFilter: 'blur(15px)', textAlign: 'center' 
                }}
              >
                <div style={{ fontSize: '40px', marginBottom: '15px' }}>{r.icon}</div>
                <h4 style={{ color: 'var(--text-main)', fontWeight: '800', marginBottom: '8px' }}>{r.name}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', margin: 0 }}>{r.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {latestResult && !isSevere && (
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          style={{ 
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', 
            padding: '40px', borderRadius: '35px', marginBottom: '60px', color: 'white',
            boxShadow: '0 30px 60px rgba(99, 102, 241, 0.25)', position: 'relative', overflow: 'hidden'
          }}
        >
          <div style={{ position: 'relative', zIndex: 2 }}>
            <span style={{ background: 'rgba(255,255,255,0.2)', padding: '6px 14px', borderRadius: '100px', fontSize: '11px', fontWeight: '800' }}>TRENDING</span>
            <h3 style={{ fontSize: '2rem', margin: '20px 0 10px 0', fontWeight: '900' }}>Your {latestResult.assessmentName} Insight</h3>
            <p style={{ opacity: 0.9, maxWidth: '600px', lineHeight: '1.7', fontSize: '1.1rem', marginBottom: '30px' }}>
              Your last result was <strong>{latestResult.category}</strong>. Check your Mind Profile to see how your scores are changing over time.
            </p>
            <Link to="/insights" style={{ background: 'white', color: '#6366f1', padding: '14px 28px', borderRadius: '15px', textDecoration: 'none', fontWeight: '800', fontSize: '14px', display: 'inline-block' }}>View Full Profile</Link>
          </div>
          <div style={{ position: 'absolute', right: '-20px', bottom: '-20px', fontSize: '15rem', opacity: 0.1, pointerEvents: 'none' }}>🧠</div>
        </motion.div>
      )}

      <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '25px', color: 'var(--text-main)' }}>Clinical Suite</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '50px' }}>
        {assessments.map((test, index) => (
          <Link key={index} to={test.path} style={{ textDecoration: 'none' }}>
            <motion.div whileHover={{ y: -5, borderColor: test.color }} style={{ background: 'var(--bg-card)', padding: '25px', borderRadius: '24px', border: '1px solid var(--border-color)', height: '100%', boxSizing: 'border-box', backdropFilter: 'blur(10px)', transition: 'all 0.3s' }}>
              <div style={{ width: '40px', height: '4px', background: test.color, borderRadius: '2px', marginBottom: '15px' }}></div>
              <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: '800', margin: '0 0 5px 0' }}>{test.name}</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.4', margin: 0 }}>{test.desc}</p>
            </motion.div>
          </Link>
        ))}
      </div>

      <Chatbot />
    </motion.div>
  );
}

export default Home;