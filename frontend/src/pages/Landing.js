import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Landing() {
  const features = [
    { title: "Clinical Assessments", desc: "Access 10+ evidence-based tools including GAD-7, PHQ-9, and specialized burnout scales.", icon: "📊" },
    { title: "Growth Tracking", desc: "Visualize your journey with personalized trend charts and secure data history.", icon: "📈" },
    { title: "Calm Mode", desc: "A sensory-friendly dark interface designed for late-night reflection and relaxation.", icon: "🌙" },
    { title: "Smart Resources", desc: "Get tailored strategies and articles based on your unique assessment profiles.", icon: "🧠" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      style={{ overflowX: 'hidden' }}
    >
      {/* --- HERO SECTION --- */}
      <section style={{ textAlign: 'center', padding: '80px 20px', position: 'relative' }}>
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{ fontSize: '3.5rem', fontWeight: '900', color: 'var(--text-main)', marginBottom: '20px', lineHeight: '1.1' }}>
            Your Mind, <span style={{ color: '#6366f1' }}>Understood.</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 40px auto', lineHeight: '1.6' }}>
            The professional suite for mental well-being. Track your progress, discover patterns, and access expert-backed resources in one secure space.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '20px' }}>
            <Link to="/register" style={{ textDecoration: 'none' }}>
              <button style={{ padding: '18px 40px', fontSize: '18px' }}>Start Your Journey</button>
            </Link>
            <Link to="/login" style={{ textDecoration: 'none' }}>
              <button style={{ padding: '18px 40px', fontSize: '18px', background: 'var(--bg-card)', color: 'var(--text-main)', border: '1px solid var(--border-color)', boxShadow: 'none' }}>
                Login
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Decorative Background Glow */}
        <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '80%', height: '400px', background: 'radial-gradient(circle, rgba(99,102,241,0.1) 0%, rgba(255,255,255,0) 70%)', zIndex: -1 }}></div>
      </section>

      {/* --- FEATURES GRID --- */}
      <section style={{ padding: '80px 0' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '50px', fontWeight: '800' }}>Comprehensive Support</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
          {features.map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              style={{ 
                background: 'var(--bg-card)', padding: '40px', borderRadius: '30px', 
                border: '1px solid var(--border-color)', textAlign: 'center', backdropFilter: 'blur(10px)' 
              }}
            >
              <div style={{ fontSize: '40px', marginBottom: '20px' }}>{f.icon}</div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', fontWeight: '800' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section style={{ 
        background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', 
        padding: '60px', borderRadius: '40px', textAlign: 'center', color: 'white', marginTop: '40px',
        boxShadow: '0 20px 50px rgba(99, 102, 241, 0.3)'
      }}>
        <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '20px' }}>Ready to prioritize yourself?</h2>
        <p style={{ opacity: 0.9, marginBottom: '30px', fontSize: '1.1rem' }}>Join 1,000+ users tracking their mental health journey.</p>
        <Link to="/register">
          <button style={{ background: 'white', color: '#6366f1', padding: '18px 50px', fontSize: '18px' }}>
            Create Free Account
          </button>
        </Link>
      </section>

      {/* --- FOOTER --- */}
      <footer style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-muted)', fontSize: '12px' }}>
        <p>© 2026 Mental Health Hub | Expert Consultation by Aditya Yadav</p>
      </footer>
    </motion.div>
  );
}

export default Landing;