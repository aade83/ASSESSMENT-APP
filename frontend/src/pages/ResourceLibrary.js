import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const resources = [
  { id: 1, category: "High Strain", title: "The 5-Minute Grounding Technique", tag: "Stress", content: "When things feel heavy, use the 5-4-3-2-1 method: Identify 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you can taste." },
  { id: 2, category: "Moderate Anxiety", title: "Understanding Worry Loops", tag: "Anxiety", content: "Anxiety often feeds on uncertainty. Try 'Worry Scheduling'—set aside 15 minutes a day to worry, and redirect your mind outside that window." },
  { id: 3, category: "Insomnia", title: "Digital Sunset Protocol", tag: "Sleep", content: "Melatonin production is delayed by blue light. Try turning off all screens 60 minutes before bed to prime your brain for deep sleep." },
  { id: 4, category: "Work Burnout", title: "The Power of Micro-Breaks", tag: "Work", content: "Burnout isn't just about hard work; it's about lack of recovery. A 2-minute 'unplug' every hour can prevent long-term exhaustion." },
  { id: 5, category: "Perfectionism", title: "The 'Good Enough' Rule", tag: "Personal Growth", content: "Perfectionism is often a shield. Practice 'Procrastination exposure' by completing a minor task to 80% quality instead of 100%." },
  { id: 6, category: "Teen ADHD Check", title: "Structure for Adolescent Focus", tag: "Parenting", content: "For teens struggling with focus, use 'Body Doubling'—simply sitting in the same room while they work can significantly increase their productivity." }
];

function ResourceLibrary({ user }) {
  const [latestResult, setLatestResult] = useState(null);
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    if (user?.id) {
      fetch(`http://127.0.0.1:5001/api/results/user/${user.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.length > 0) {
            const sorted = data.sort((a, b) => new Date(b.dateTaken) - new Date(a.dateTaken));
            setLatestResult(sorted[0]);
          }
        });
    }
  }, [user]);

  // Logic to find "Recommended" resources based on the user's latest score
  const recommendedResources = resources.filter(res => 
    latestResult?.category.includes(res.category) || latestResult?.assessmentName.includes(res.tag)
  );

  const filteredResources = activeTab === 'All' 
    ? resources 
    : resources.filter(res => res.tag === activeTab);

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}
      style={{ paddingBottom: '50px' }}
    >
      <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '10px' }}>Library</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Evidence-based strategies tailored to your profile.</p>

      {/* --- SMART RECOMMENDATION SECTION --- */}
      {recommendedResources.length > 0 && (
        <div style={{ marginBottom: '50px' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#6366f1', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '8px', height: '8px', background: '#6366f1', borderRadius: '50%' }}></span>
            Recommended for Your Current State
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {recommendedResources.map(res => (
              <motion.div 
                key={`rec-${res.id}`} whileHover={{ scale: 1.02 }}
                style={{ background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)', padding: '25px', borderRadius: '24px', color: 'white' }}
              >
                <span style={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase', opacity: 0.8 }}>{res.tag}</span>
                <h4 style={{ fontSize: '1.3rem', margin: '10px 0' }}>{res.title}</h4>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.6', opacity: 0.9 }}>{res.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* --- CATEGORY TABS --- */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '20px', marginBottom: '20px' }}>
        {['All', 'Stress', 'Anxiety', 'Sleep', 'Work', 'Parenting'].map(tab => (
          <button 
            key={tab} onClick={() => setActiveTab(tab)}
            style={{ 
              background: activeTab === tab ? 'var(--text-main)' : 'var(--bg-card)', 
              color: activeTab === tab ? 'var(--bg-app)' : 'var(--text-main)',
              padding: '8px 20px', borderRadius: '100px', border: '1px solid var(--border-color)', boxShadow: 'none', whiteSpace: 'nowrap'
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* --- GENERAL GRID --- */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {filteredResources.map(res => (
          <motion.div 
            key={res.id} layout
            style={{ background: 'var(--bg-card)', padding: '25px', borderRadius: '24px', border: '1px solid var(--border-color)', backdropFilter: 'blur(10px)' }}
          >
            <span style={{ color: '#6366f1', fontSize: '10px', fontWeight: '900', textTransform: 'uppercase' }}>{res.tag}</span>
            <h4 style={{ margin: '10px 0', fontSize: '1.1rem', color: 'var(--text-main)' }}>{res.title}</h4>
            <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-muted)' }}>{res.content}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default ResourceLibrary;