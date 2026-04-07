import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';

function Login({ setUser }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    try {
      // Direct IP used to avoid DNS "Pending" issues on Mac
      const res = await fetch('http://127.0.0.1:5001/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setUser(data.user);
        navigate('/');
      } else {
        setError(data.error || 'Invalid credentials');
      }
    } catch (err) {
      console.error("Login Network Error:", err);
      setError('Cannot connect to the server. Please check your backend terminal.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="auth-container">
      <div className="question-block" style={{ maxWidth: '400px', margin: '100px auto' }}>
        <h2 style={{ fontWeight: '900', marginBottom: '10px', textAlign: 'center' }}>Welcome Back</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '30px', fontSize: '14px', textAlign: 'center' }}>
          Enter your details to access your Mind Profile.
        </p>
        
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '800', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Email Address</label>
            <input 
              type="email" 
              placeholder="name@email.com" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              required 
            />
          </div>
          <div style={{ marginBottom: '30px' }}>
            <label style={{ display: 'block', marginBottom: '8px', fontWeight: '800', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>

          {error && <p style={{ color: '#ef4444', fontSize: '13px', fontWeight: '700', marginBottom: '20px', textAlign: 'center' }}>{error}</p>}

          <button type="submit" style={{ width: '100%', background: 'var(--primary)' }}>Sign In</button>
        </form>
        
        <p style={{ marginTop: '20px', fontSize: '14px', textAlign: 'center' }}>
          New to the Hub? <Link to="/register" style={{ color: 'var(--primary)', fontWeight: '800', textDecoration: 'none' }}>Create Account</Link>
        </p>
      </div>
    </motion.div>
  );
}

export default Login;