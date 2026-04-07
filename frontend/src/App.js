import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import './index.css'; 

// --- PAGE IMPORTS ---
import Home from './pages/Home';
import Landing from './pages/Landing';
import StressScale from './pages/StressScale';
import PHQ9 from './pages/PHQ9';
import Insomnia from './pages/Insomnia';
import GAD7 from './pages/GAD7';
import ParentalBurnout from './pages/ParentalBurnout';
import Oldenburg from './pages/Oldenburg';
import PMDD from './pages/PMDD';
import CommunicationStyle from './pages/CommunicationStyle';
import DigitalStress from './pages/DigitalStress';
import Perfectionism from './pages/Perfectionism';
import AdhdCheck from './pages/AdhdCheck';
import BreathingTimer from './pages/BreathingTimer';
import ResourceLibrary from './pages/ResourceLibrary';
import Journal from './pages/Journal';
import MindfulnessPlayer from './pages/MindfulnessPlayer';
import WallOfHope from './pages/WallOfHope';
import AppointmentBooking from './pages/AppointmentBooking';
import PersonalInsights from './pages/PersonalInsights';
import GoalTracker from './pages/GoalTracker';
import CrisisResources from './pages/CrisisResources'; 
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

function ProtectedRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />;
  return React.cloneElement(children, { user });
}

function AnimatedRoutes({ user, setUser }) {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />
        <Route path="/sos" element={<CrisisResources />} />
        <Route path="/" element={user ? <Home user={user} /> : <Landing />} />

        <Route path="/stress" element={<ProtectedRoute user={user}><StressScale /></ProtectedRoute>} />
        <Route path="/gad7" element={<ProtectedRoute user={user}><GAD7 /></ProtectedRoute>} />
        <Route path="/phq9" element={<ProtectedRoute user={user}><PHQ9 /></ProtectedRoute>} />
        <Route path="/insomnia" element={<ProtectedRoute user={user}><Insomnia /></ProtectedRoute>} />
        <Route path="/parental" element={<ProtectedRoute user={user}><ParentalBurnout /></ProtectedRoute>} />
        <Route path="/oldenburg" element={<ProtectedRoute user={user}><Oldenburg /></ProtectedRoute>} />
        <Route path="/pmdd" element={<ProtectedRoute user={user}><PMDD /></ProtectedRoute>} />
        <Route path="/communication" element={<ProtectedRoute user={user}><CommunicationStyle /></ProtectedRoute>} />
        <Route path="/digital-stress" element={<ProtectedRoute user={user}><DigitalStress /></ProtectedRoute>} />
        <Route path="/perfectionism" element={<ProtectedRoute user={user}><Perfectionism /></ProtectedRoute>} />
        <Route path="/adhd-check" element={<ProtectedRoute user={user}><AdhdCheck /></ProtectedRoute>} />
        
        <Route path="/breathe" element={<ProtectedRoute user={user}><BreathingTimer /></ProtectedRoute>} />
        <Route path="/library" element={<ProtectedRoute user={user}><ResourceLibrary /></ProtectedRoute>} />
        <Route path="/journal" element={<ProtectedRoute user={user}><Journal /></ProtectedRoute>} />
        <Route path="/audio" element={<ProtectedRoute user={user}><MindfulnessPlayer /></ProtectedRoute>} />
        <Route path="/wall" element={<ProtectedRoute user={user}><WallOfHope /></ProtectedRoute>} />
        <Route path="/book" element={<ProtectedRoute user={user}><AppointmentBooking /></ProtectedRoute>} />
        <Route path="/insights" element={<ProtectedRoute user={user}><PersonalInsights /></ProtectedRoute>} />
        <Route path="/goals" element={<ProtectedRoute user={user}><GoalTracker /></ProtectedRoute>} />

        <Route path="/dashboard" element={<ProtectedRoute user={user}><Dashboard /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute user={user}><Profile setUser={setUser} /></ProtectedRoute>} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  return (
    <Router>
      <div className="app-container">
        <h1 className="premium-title">Mental Health Hub</h1>
        
        <nav className="floating-nav">
          {user ? (
            <>
              <Link to="/">Home</Link>
              
              <button onClick={toggleTheme} style={{ background: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer', padding: '0 10px' }}>
                {theme === 'light' ? '🌙' : '☀️'}
              </button>

              <Link to="/profile" className="nav-link-admin" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: 'var(--text-main)', color: 'var(--bg-app)' }}>
                <div style={{ width: '22px', height: '22px', background: 'var(--bg-app)', borderRadius: '50%', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: '800' }}>
                  {user.name.charAt(0).toUpperCase()}
                </div>
                Settings
              </Link>
            </>
          ) : (
            <>
              <Link to="/" style={{ fontWeight: '800' }}>Overview</Link>
              <button onClick={toggleTheme} style={{ background: 'transparent', border: 'none', fontSize: '18px', cursor: 'pointer' }}>
                {theme === 'light' ? '🌙' : '☀️'}
              </button>
              <Link to="/login" style={{ background: 'var(--bg-card)', color: 'var(--text-main)' }}>Login</Link>
              <Link to="/register" style={{ background: '#6366f1', color: 'white' }}>Register</Link>
            </>
          )}
        </nav>

        <AnimatedRoutes user={user} setUser={setUser} />
      </div>
    </Router>
  );
}

export default App;