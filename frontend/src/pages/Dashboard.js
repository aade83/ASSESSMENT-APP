import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

function Dashboard() {
  const [databaseRecords, setDatabaseRecords] = useState([]);
  const [bookings, setBookings] = useState([]); // New state for session interests

  useEffect(() => {
    // Fetch Assessment Results
    fetch('http://127.0.0.1:5001/api/results')
      .then(res => res.json())
      .then(data => setDatabaseRecords(data));

    // Fetch Booking Interests
    fetch('http://127.0.0.1:5001/api/bookings')
      .then(res => res.json())
      .then(data => setBookings(data));
  }, []);

  const generateChartData = () => {
    const counts = {};
    databaseRecords.forEach(record => {
      counts[record.assessmentName] = (counts[record.assessmentName] || 0) + 1;
    });
    return Object.keys(counts).map(key => ({
      name: key.replace(' Assessment', '').replace(' Scale', ''), 
      total: counts[key]
    }));
  };

  return (
    <div>
      <h2 style={{ color: '#0f172a', fontWeight: '800', fontSize: '2rem' }}>Admin Dashboard</h2>
      
      {/* 1. ASSESSMENT VOLUME CHART */}
      <div style={{ background: 'white', padding: '30px', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.04)', marginBottom: '40px' }}>
        <h3 style={{ textAlign: 'center', color: '#64748b', marginBottom: '20px' }}>Assessment Volume</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={generateChartData()}>
            <XAxis dataKey="name" stroke="#94a3b8" axisLine={false} tickLine={false} />
            <YAxis allowDecimals={false} stroke="#94a3b8" axisLine={false} tickLine={false} />
            <Tooltip cursor={{fill: '#f8fafc'}} />
            <Bar dataKey="total" fill="#6366f1" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 2. RECENT SESSION REQUESTS (Step 56) */}
      <h3 style={{ color: '#1e293b', fontWeight: '700' }}>Therapist Booking Interests</h3>
      <div className="table-container" style={{ marginBottom: '40px' }}>
        <table>
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Assessment</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((book) => (
              <tr key={book._id}>
                <td style={{ fontWeight: '600' }}>{book.userName}</td>
                <td>{book.userEmail}</td>
                <td>{book.assessmentName}</td>
                <td>
                  <span style={{ 
                    padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '800',
                    background: book.interested ? '#dcfce7' : '#f1f5f9',
                    color: book.interested ? '#166534' : '#64748b'
                  }}>
                    {book.interested ? "Interested" : "Observing"}
                  </span>
                </td>
                <td>{new Date(book.date).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 3. ORIGINAL ASSESSMENT DATA TABLE */}
      <h3 style={{ color: '#1e293b', fontWeight: '700' }}>All Assessment Results</h3>
      <div className="table-container">
        <table>
          <thead>
            <tr><th>Date</th><th>Assessment</th><th>Score</th><th>Category</th></tr>
          </thead>
          <tbody>
            {databaseRecords.map((record) => (
              <tr key={record._id}>
                <td>{new Date(record.dateTaken).toLocaleDateString()}</td>
                <td style={{ fontWeight: '600' }}>{record.assessmentName}</td>
                <td><span style={{ background: '#e0e7ff', color: '#4338ca', padding: '4px 8px', borderRadius: '20px', fontWeight: 'bold' }}>{record.score}</span></td>
                <td>{record.category}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;