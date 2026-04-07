import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

function Profile({ user, setUser }) {
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  // Fetching the clinical history from the stable backend port
  useEffect(() => {
    if (user?.id) {
      fetch(`http://127.0.0.1:5001/api/results/user/${user.id}`)
        .then(res => res.json())
        .then(data => {
          const sorted = data.sort((a, b) => new Date(b.dateTaken) - new Date(a.dateTaken));
          setResults(sorted);
        })
        .catch(err => console.error("History fetch failed:", err));
    }
  }, [user?.id]);

  // --- THE "MENTAL HEALTH HUB" PDF ENGINE ---
  const generateAssessmentPDF = (result) => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // 1. Branding Header
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("Mental Health Hub", pageWidth / 2, 20, { align: 'center' });
    
    // 2. Report Type
    doc.setFontSize(14);
    doc.setFont("helvetica", "normal");
    doc.text("Professional Assessment Report", pageWidth / 2, 30, { align: 'center' });
    
    // 3. Patient & Date Metadata
    doc.setFontSize(11);
    doc.text(`Patient Name: ${user.name}`, 20, 45);
    doc.text(`Email: ${user.email}`, 20, 52);
    doc.text(`Date of Assessment: ${new Date(result.dateTaken).toLocaleDateString('en-GB')}`, 20, 59);
    
    // 4. Specific Test Title
    doc.setFont("helvetica", "bold");
    doc.text(result.assessmentName, 20, 68);

    // 5. Results Table (Plain Theme to match your sample)
    autoTable(doc, {
      startY: 75,
      body: [
        ["Overall Score:", `${result.score}`],
        ["Classification:", `${result.category.toUpperCase()}`]
      ],
      theme: 'plain',
      styles: { fontSize: 12, cellPadding: 5 },
      columnStyles: {
        0: { fontStyle: 'bold', width: 40 },
        1: { halign: 'left' }
      }
    });

    // 6. Professional Disclaimer
    const finalY = doc.lastAutoTable.finalY;
    doc.setFont("helvetica", "italic");
    doc.setFontSize(10);
    doc.setTextColor(100);
    const disclaimer = "This screening tool provides an overview of your current patterns. A qualified professional can provide a full evaluation and guidance. It is recommended to track these results over time to observe shifts in your well-being.";
    const splitDisclaimer = doc.splitTextToSize(disclaimer, pageWidth - 40);
    doc.text(splitDisclaimer, 20, finalY + 15);

    // 7. Expert Consultant Signature & Footer
    doc.setFont("helvetica", "bold");
    doc.setTextColor(0);
    doc.text(`Expert Consultant: ${user.name} Yadav`, 20, finalY + 45); 
    
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("Mental Health Hub Confidential Report", pageWidth / 2, 285, { align: 'center' });

    doc.save(`${user.name}_${result.assessmentName}.pdf`);
  };

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    navigate('/login');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ paddingBottom: '100px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900' }}>Your Profile</h2>
          <button 
            onClick={handleLogout} 
            style={{ background: '#ef4444', color: 'white', padding: '10px 25px', borderRadius: '12px', border: 'none', fontWeight: '800', cursor: 'pointer' }}
          >
            LOGOUT
          </button>
        </div>

        {/* --- ACCOUNT INFORMATION --- */}
        <div className="question-block" style={{ marginBottom: '50px' }}>
          <h3 style={{ marginBottom: '20px', fontSize: '18px', fontWeight: '800' }}>Account Details</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <div>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Full Name</label>
              <p style={{ fontSize: '18px', fontWeight: '700', margin: '5px 0' }}>{user?.name}</p>
            </div>
            <div>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Email Address</label>
              <p style={{ fontSize: '18px', fontWeight: '700', margin: '5px 0' }}>{user?.email}</p>
            </div>
          </div>
        </div>

        {/* --- ASSESSMENT HISTORY TABLE --- */}
        <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '20px' }}>Assessment History</h3>
        
        <div className="question-block" style={{ padding: '0', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ background: 'var(--bg-app)' }}>
              <tr>
                <th style={{ padding: '20px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)' }}>TEST NAME</th>
                <th style={{ padding: '20px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)' }}>DATE</th>
                <th style={{ padding: '20px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)' }}>SCORE</th>
                <th style={{ padding: '20px', fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, index) => (
                <tr key={index} style={{ borderTop: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '20px', fontWeight: '700' }}>{r.assessmentName}</td>
                  <td style={{ padding: '20px', color: 'var(--text-muted)', fontSize: '14px' }}>
                    {new Date(r.dateTaken).toLocaleDateString()}
                  </td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ 
                      background: r.score > 15 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(16, 185, 129, 0.1)',
                      color: r.score > 15 ? '#ef4444' : '#10b981',
                      padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: '900'
                    }}>
                      {r.score} / 30
                    </span>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <button 
                      onClick={() => generateAssessmentPDF(r)}
                      style={{ background: 'var(--primary)', color: 'white', padding: '8px 18px', borderRadius: '10px', fontSize: '11px', fontWeight: '800', border: 'none', cursor: 'pointer' }}
                    >
                      DOWNLOAD PDF ↓
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {results.length === 0 && (
            <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No history found. Take your first assessment to begin tracking.
            </p>
          )}
        </div>

      </div>
    </motion.div>
  );
}

export default Profile;