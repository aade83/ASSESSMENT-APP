import React from 'react';
import { motion } from 'framer-motion';

// --- DEFINE MOOD PALETTES ---
const moodPalettes = {
  // Classic Stress (High GAD-7 / Stress Scale) -> Cool Indigo (Calming)
  calm: {
    color1: '#a5b4fc', // Indigo 300
    color2: '#6366f1', // Indigo 500
    filter: 'url(#goo) blur(20px)',
    speed: '25s'
  },
  // High Depression (PHQ-9) -> Bright Sky (Uplifting)
  lift: {
    color1: '#f0f9ff', // Sky 50
    color2: '#0ea5e9', // Sky 500
    filter: 'url(#goo) blur(15px)',
    speed: '30s'
  },
  // High Burnout (Work/Parental) -> Restorative Emerald
  restore: {
    color1: '#a7f3d0', // Emerald 200
    color2: '#10b981', // Emerald 500
    filter: 'url(#goo) blur(25px)',
    speed: '20s'
  },
  // Default/Neutral -> Minimalist Slate
  neutral: {
    color1: '#e2e8f0', // Slate 200
    color2: '#94a3b8', // Slate 400
    filter: 'url(#goo) blur(30px)',
    speed: '40s'
  }
};

function SafeSpace({ latestResult }) {
  
  // 1. Determine the active palette based on the user's latest data
  let activePalette = moodPalettes.neutral;

  if (latestResult) {
    const name = latestResult.assessmentName.toLowerCase();
    const category = latestResult.category.toLowerCase();
    
    if (category.includes('severe') || category.includes('moderate')) {
      if (name.includes('anxiety') || name.includes('stress')) activePalette = moodPalettes.calm;
      else if (name.includes('depression')) activePalette = moodPalettes.lift;
      else if (name.includes('burnout')) activePalette = moodPalettes.restore;
    }
  }

  // Define unique animations for the blobs
  const blobVariants = {
    animate: (customSpeed) => ({
      x: ['0vw', '60vw', '10vw', '70vw', '0vw'],
      y: ['0vh', '50vh', '100vh', '40vh', '0vh'],
      scale: [1, 1.3, 0.8, 1.2, 1],
      rotate: [0, 180, 360, 180, 0],
      transition: {
        duration: parseInt(customSpeed),
        repeat: Infinity,
        ease: 'linear'
      }
    })
  };

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, overflow: 'hidden', background: 'var(--bg-app)', pointerEvents: 'none' }}>
      
      {/* SVG filter needed for the 'Gooey' fluid effect */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <defs>
          <filter id="goo">
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 40 -15" result="goo" />
          </filter>
        </defs>
      </svg>

      {/* --- THE AMBIENT AURA CONTAINER --- */}
      <div style={{ position: 'absolute', width: '100%', height: '100%', filter: activePalette.filter }}>
        
        {/* Blob 1 */}
        <motion.div
          custom={activePalette.speed}
          variants={blobVariants}
          animate="animate"
          style={{
            position: 'absolute', width: '400px', height: '400px',
            background: `radial-gradient(circle, ${activePalette.color1}ee 0%, transparent 70%)`,
            opacity: 0.6,
            top: '-10%', left: '10%',
          }}
        />

        {/* Blob 2 (Offset Speed & Location) */}
        <motion.div
          custom={`${parseInt(activePalette.speed) * 1.5}s`}
          variants={blobVariants}
          animate="animate"
          style={{
            position: 'absolute', width: '500px', height: '500px',
            background: `radial-gradient(circle, ${activePalette.color2}cc 0%, transparent 70%)`,
            opacity: 0.5,
            top: '40%', right: '10%',
          }}
        />

        {/* Blob 3 (Small, Fast Accent) */}
        <motion.div
          custom={`${parseInt(activePalette.speed) * 0.8}s`}
          variants={blobVariants}
          animate="animate"
          style={{
            position: 'absolute', width: '300px', height: '300px',
            background: `radial-gradient(circle, ${activePalette.color1}aa 0%, transparent 70%)`,
            opacity: 0.4,
            bottom: '10%', left: '40%',
          }}
        />

      </div>
    </div>
  );
}

export default SafeSpace;