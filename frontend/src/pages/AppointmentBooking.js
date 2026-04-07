import React, { useState, useEffect, useCallback } from 'react'; // Added useCallback
import { motion } from 'framer-motion';

const timeSlots = ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];

function AppointmentBooking({ user }) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedSlot, setSelectedSlot] = useState('');
  const [success, setSuccess] = useState(false);
  const [history, setHistory] = useState([]);

  // 1. Wrap fetchHistory in useCallback to stabilize it
  const fetchHistory = useCallback(() => {
    if (user?.id) {
      fetch(`http://localhost:5000/api/bookings/user/${user.id}`)
        .then(res => res.json())
        .then(data => setHistory(data))
        .catch(err => console.error("Booking fetch error:", err));
    }
  }, [user?.id]); // Only recreate if user.id changes

  // 2. Now we can safely include fetchHistory in the dependency array
  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot) return;

    try {
      const response = await fetch('http://127.0.0.1:5001/api/book-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          userName: user.name,
          userEmail: user.email,
          date: selectedDate,
          timeSlot: selectedSlot
        })
      });

      if (response.ok) {
        setSuccess(true);
        fetchHistory(); // Refresh the list
        setSelectedSlot(''); // Reset selection
        setTimeout(() => setSuccess(false), 5000);
      } else {
        const errorData = await response.json();
        alert(errorData.error || "This slot is already taken. Please pick another.");
      }
    } catch (error) {
      console.error("Booking error:", error);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 style={{ fontSize: '2.2rem', fontWeight: '800', marginBottom: '10px', color: 'var(--text-main)' }}>Schedule a Session</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Expert consultation with Aditya Yadav.</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '40px' }}>
        
        {/* --- BOOKING FORM --- */}
        <div style={{ background: 'var(--bg-card)', padding: '35px', borderRadius: '24px', border: '1px solid var(--border-color)', backdropFilter: 'blur(10px)' }}>
          <form onSubmit={handleBooking}>
            <div className="question-block">
              <p style={{ fontWeight: '700', marginBottom: '10px', color: 'var(--text-main)' }}>Select Date</p>
              <input 
                type="date" 
                min={new Date().toISOString().split('T')[0]} 
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ width: '100%', boxSizing: 'border-box' }}
                required
              />
            </div>

            <div className="question-block">
              <p style={{ fontWeight: '700', marginBottom: '15px', color: 'var(--text-main)' }}>Available Slots</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {timeSlots.map(slot => (
                  <button 
                    key={slot} type="button"
                    onClick={() => setSelectedSlot(slot)}
                    style={{ 
                      background: selectedSlot === slot ? '#6366f1' : 'var(--bg-app)',
                      color: selectedSlot === slot ? 'white' : 'var(--text-main)',
                      padding: '12px', fontSize: '13px', border: '1px solid var(--border-color)', boxShadow: 'none', transition: 'all 0.2s'
                    }}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" style={{ width: '100%', marginTop: '10px' }}>
              Confirm Booking
            </button>
          </form>

          {success && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} style={{ color: '#10b981', fontWeight: '700', textAlign: 'center', marginTop: '20px', padding: '10px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px' }}>
              🎉 Session booked successfully!
            </motion.div>
          )}
        </div>

        {/* --- UPCOMING SESSIONS --- */}
        <div>
          <h3 style={{ fontWeight: '800', marginBottom: '20px', color: 'var(--text-main)' }}>My Appointments</h3>
          {history.length === 0 ? (
            <div style={{ padding: '40px', border: '2px dashed var(--border-color)', borderRadius: '24px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No sessions scheduled yet.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {history.map(session => (
                <motion.div 
                  key={session._id} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: '20px', border: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div>
                    <p style={{ margin: 0, fontWeight: '800', fontSize: '1.1rem', color: 'var(--text-main)' }}>{session.timeSlot}</p>
                    <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '14px' }}>
                      {new Date(session.date).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                  <span style={{ background: '#dcfce7', color: '#166534', padding: '6px 14px', borderRadius: '100px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase' }}>
                    Confirmed
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
}

export default AppointmentBooking;