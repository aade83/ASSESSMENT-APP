import React, { useState, useEffect, useCallback } from 'react';

const API_BASE_URL = "http://127.0.0.1:5001/api";

const AppointmentBooking = ({ userId = "69d3987" }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({ assessmentType: '', date: '', time: '' });

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/bookings/user/${userId}`);
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => { fetchBookings(); }, [fetchBookings]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/book-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, ...formData }),
      });
      if (res.ok) {
        setFormData({ assessmentType: '', date: '', time: '' });
        fetchBookings();
      }
    } catch (err) {
      alert("Booking failed. Check console.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={styles.pageWrapper}>
      <div style={styles.glassContainer}>
        
        {/* LEFT PANEL: The Action Center */}
        <div style={styles.leftPanel}>
          <header style={styles.header}>
            <div style={styles.badge}>Assessment Hub</div>
            <h1 style={styles.mainTitle}>Schedule Session</h1>
            <p style={styles.subtitle}>Select your assessment path and preferred time slot.</p>
          </header>

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Category</label>
              <select 
                style={styles.select}
                value={formData.assessmentType}
                onChange={(e) => setFormData({...formData, assessmentType: e.target.value})}
                required
              >
                <option value="">Choose Assessment...</option>
                <option value="Technical Interview">Technical Interview</option>
                <option value="Cognitive Ability">Cognitive Ability</option>
                <option value="Coding Challenge">Coding Challenge</option>
              </select>
            </div>

            <div style={styles.row}>
              <div style={{...styles.inputGroup, flex: 1}}>
                <label style={styles.label}>Date</label>
                <input 
                  type="date" 
                  style={styles.input} 
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  required 
                />
              </div>
              <div style={{...styles.inputGroup, flex: 1}}>
                <label style={styles.label}>Time</label>
                <input 
                  type="time" 
                  style={styles.input}
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                  required 
                />
              </div>
            </div>

            <button type="submit" disabled={submitting} style={styles.primaryBtn}>
              {submitting ? "Syncing..." : "Confirm Schedule"}
            </button>
          </form>
        </div>

        {/* RIGHT PANEL: The Feed */}
        <div style={styles.rightPanel}>
          <div style={styles.feedHeader}>
            <h2 style={styles.sectionTitle}>Upcoming Queue</h2>
            <span style={styles.countBadge}>{bookings.length} Sessions</span>
          </div>

          <div style={styles.scrollArea}>
            {loading ? (
              <div style={styles.shimmer}>Loading Schedule...</div>
            ) : bookings.length > 0 ? (
              bookings.map((b, i) => (
                <div key={i} style={styles.sessionCard}>
                  <div style={styles.cardIcon}>⚡</div>
                  <div style={styles.cardContent}>
                    <div style={styles.cardType}>{b.assessmentType}</div>
                    <div style={styles.cardTime}>{b.date} • {b.time}</div>
                  </div>
                  <div style={styles.statusDot}></div>
                </div>
              ))
            ) : (
              <div style={styles.emptyState}>
                <p>No active assessments found.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

// HIGH-PROFILE UI/UX STYLES
const styles = {
  pageWrapper: {
    minHeight: '100vh',
    background: 'radial-gradient(circle at top left, #1e293b, #0f172a)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: "'Inter', sans-serif",
  },
  glassContainer: {
    width: '1000px',
    height: '650px',
    background: 'rgba(255, 255, 255, 0.03)',
    backdropFilter: 'blur(12px)',
    borderRadius: '24px',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    display: 'flex',
    overflow: 'hidden',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  },
  leftPanel: {
    flex: '1',
    padding: '60px',
    borderRight: '1px solid rgba(255, 255, 255, 0.05)',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  rightPanel: {
    flex: '0.8',
    background: 'rgba(0, 0, 0, 0.2)',
    padding: '40px',
    display: 'flex',
    flexDirection: 'column',
  },
  header: { marginBottom: '40px' },
  badge: {
    color: '#38bdf8',
    fontSize: '12px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '1.5px',
    marginBottom: '8px',
  },
  mainTitle: { color: '#f8fafc', fontSize: '32px', fontWeight: '800', margin: '0 0 12px 0' },
  subtitle: { color: '#94a3b8', fontSize: '15px', lineHeight: '1.6' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  row: { display: 'flex', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '8px' },
  label: { color: '#cbd5e1', fontSize: '13px', fontWeight: '600' },
  input: {
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '14px',
    color: '#fff',
    fontSize: '15px',
    outline: 'none',
  },
  select: {
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '12px',
    padding: '14px',
    color: '#fff',
    fontSize: '15px',
    appearance: 'none',
  },
  primaryBtn: {
    marginTop: '20px',
    background: 'linear-gradient(135deg, #3b82f6, #2563eb)',
    color: 'white',
    border: 'none',
    padding: '16px',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '16px',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  feedHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' },
  sectionTitle: { color: '#f8fafc', fontSize: '18px', fontWeight: '700' },
  countBadge: { background: '#1e293b', color: '#94a3b8', padding: '4px 12px', borderRadius: '20px', fontSize: '12px' },
  scrollArea: { overflowY: 'auto', flex: 1, paddingRight: '10px' },
  sessionCard: {
    background: 'rgba(255, 255, 255, 0.03)',
    padding: '20px',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '12px',
    border: '1px solid rgba(255, 255, 255, 0.05)',
  },
  cardIcon: { fontSize: '20px', background: 'rgba(56, 189, 248, 0.1)', padding: '10px', borderRadius: '12px' },
  cardType: { color: '#f8fafc', fontWeight: '600', fontSize: '15px' },
  cardTime: { color: '#64748b', fontSize: '13px', marginTop: '4px' },
  statusDot: { width: '8px', height: '8px', background: '#22c55e', borderRadius: '50%', boxShadow: '0 0 10px #22c55e' },
  emptyState: { textAlign: 'center', color: '#475569', marginTop: '100px' },
};

export default AppointmentBooking;