import React from 'react';
import { motion } from 'framer-motion';

const globalResources = [
  { name: "National Suicide Prevention Lifeline", phone: "988", desc: "Available 24/7 in English and Spanish.", color: "#ef4444" },
  { name: "Crisis Text Line", phone: "Text HOME to 741741", desc: "Free, 24/7 confidential text support.", color: "#f59e0b" },
  { name: "The Trevor Project", phone: "1-866-488-7386", desc: "Crisis support for LGBTQ young people.", color: "#8b5cf6" },
  { name: "Vets4Warriors", phone: "1-855-838-8255", desc: "Confidential peer support for the military community.", color: "#10b981" }
];

function CrisisResources() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      style={{ maxWidth: '800px', margin: '0 auto', paddingBottom: '50px' }}
    >
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <div style={{ fontSize: '50px', marginBottom: '20px' }}>🆘</div>
        <h2 style={{ fontSize: '2.2rem', fontWeight: '900', color: '#ef4444' }}>You Are Not Alone</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>If you are in immediate danger, please call emergency services (911 or your local equivalent) immediately.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {globalResources.map((res, i) => (
          <motion.div 
            key={i}
            whileHover={{ x: 10 }}
            style={{ 
              background: 'var(--bg-card)', 
              padding: '30px', 
              borderRadius: '24px', 
              border: `1px solid ${res.color}`, 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 5px 0', color: 'var(--text-main)', fontSize: '1.3rem' }}>{res.name}</h3>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '14px' }}>{res.desc}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontSize: '1.5rem', fontWeight: '900', color: res.color }}>{res.phone}</p>
              <a href={`tel:${res.phone.replace(/\D/g,'')}`} style={{ color: 'var(--text-muted)', fontSize: '12px', textDecoration: 'underline' }}>Call Now</a>
            </div>
          </motion.div>
        ))}
      </div>

      <div style={{ marginTop: '50px', padding: '30px', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '24px', border: '1px dashed #ef4444' }}>
        <h4 style={{ color: '#ef4444', marginTop: 0 }}>International Support</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: '1.6' }}>
          If you are outside the United States, please visit <strong>befrienders.org</strong> or <strong>iasp.info/resources/Crisis_Centres</strong> to find a helpline in your country.
        </p>
      </div>
    </motion.div>
  );
}

export default CrisisResources;