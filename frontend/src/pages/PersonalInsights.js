import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// --- PolarRadiusAxis removed from the line below to fix the warning ---
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis, CartesianGrid } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function PersonalInsights({ user }) {
  const [chartData, setChartData] = useState([]);
  const [badges, setBadges] = useState([]);
  const [cloudData, setCloudData] = useState([]);
  const [pulseData, setPulseData] = useState([]);
  const [sentimentStatus, setSentimentStatus] = useState("Analyzing...");
  const [loading, setLoading] = useState(true);
  const reportRef = useRef(null);

  useEffect(() => {
    if (user?.id) {
      // 1. Fetch Assessment Data for Radar
      fetch(`http://localhost:5001/api/results/user/${user.id}`)
        .then(res => res.json())
        .then(data => {
          const categories = { 'Stress': 0, 'Anxiety': 0, 'Depression': 0, 'Sleep': 0, 'Burnout': 0 };
          data.forEach(record => {
            if (record.assessmentName.toLowerCase().includes('stress')) categories['Stress'] = record.score;
            if (record.assessmentName.toLowerCase().includes('anxiety')) categories['Anxiety'] = record.score;
            if (record.assessmentName.toLowerCase().includes('phq-9')) categories['Depression'] = record.score;
            if (record.assessmentName.toLowerCase().includes('insomnia')) categories['Sleep'] = record.score;
            if (record.assessmentName.toLowerCase().includes('burnout')) categories['Burnout'] = record.score;
          });
          setChartData(Object.keys(categories).map(key => ({ subject: key, A: categories[key], fullMark: 30 })));
          setLoading(false);
        });

      // 2. Fetch Badges
      fetch(`http://localhost:5001/api/badges/${user.id}`).then(res => res.json()).then(data => setBadges(data));

      // 3. Fetch Mood Cloud
      fetch(`http://localhost:5001/api/journals/word-cloud/${user.id}`).then(res => res.json()).then(data => setCloudData(data));

      // 4. Fetch AI Sentiment Pulse
      fetch(`http://localhost:5001/api/sentiment-pulse/${user.id}`)
        .then(res => res.json())
        .then(data => {
          setPulseData(data.pulseData);
          setSentimentStatus(data.status);
        });
    }
  }, [user?.id]);

  const exportPDF = async () => {
    const element = reportRef.current;
    const canvas = await html2canvas(element, { scale: 2, backgroundColor: '#ffffff' });
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    pdf.addImage(imgData, 'PNG', 0, 15, pdfWidth, pdfHeight);
    pdf.save(`${user.name}_Insight_Report.pdf`);
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '900', marginBottom: '5px' }}>Mind Profile</h2>
          <p style={{ color: 'var(--text-muted)' }}>AI-driven analysis of your clinical and emotional state.</p>
        </div>
        <button onClick={exportPDF} style={{ background: 'var(--primary)', color: 'white' }}>
          📄 Export Report
        </button>
      </div>

      <div ref={reportRef} style={{ background: 'transparent' }}>
        
        {/* --- ACHIEVEMENT GALLERY --- */}
        <div style={{ display: 'flex', gap: '15px', marginBottom: '40px', overflowX: 'auto', paddingBottom: '10px' }} className="no-scrollbar">
          {badges.map(badge => (
            <div key={badge._id} style={{ minWidth: '140px', background: 'var(--bg-card)', padding: '20px', borderRadius: '24px', border: '1px solid var(--primary)', textAlign: 'center' }}>
              <div style={{ fontSize: '30px', marginBottom: '5px' }}>{badge.icon}</div>
              <p style={{ margin: 0, fontWeight: '800', fontSize: '12px' }}>{badge.badgeType}</p>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px' }}>
          
          {/* RADAR CHART */}
          <div style={{ background: 'var(--bg-card)', padding: '30px', borderRadius: '30px', border: '1px solid var(--border-color)', height: '400px' }}>
            <h4 style={{ margin: '0 0 20px 0', fontSize: '14px', fontWeight: '800' }}>Clinical Dimension Map</h4>
            {!loading && (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                  <PolarGrid stroke="var(--border-color)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-main)', fontSize: 12, fontWeight: 700 }} />
                  <Radar name="Profile" dataKey="A" stroke="var(--primary)" strokeWidth={3} fill="var(--primary)" fillOpacity={0.4} />
                  <Tooltip contentStyle={{ background: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: '12px' }} />
                </RadarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* MOOD CLOUD */}
          <div style={{ background: 'var(--bg-card)', padding: '30px', borderRadius: '30px', border: '1px solid var(--border-color)', height: '400px' }}>
            <h4 style={{ margin: '0 0 20px 0', fontSize: '14px', fontWeight: '800' }}>Mood Word Cloud</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', alignItems: 'center', height: '80%' }}>
              {cloudData.map((item, i) => (
                <span key={i} style={{ fontSize: `${14 + item.value * 5}px`, color: item.value > 2 ? 'var(--primary)' : 'var(--text-muted)', fontWeight: '800' }}>
                  {item.text}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* SENTIMENT PULSE CHART */}
        <div style={{ marginTop: '30px', background: 'var(--bg-card)', padding: '35px', borderRadius: '30px', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
            <div>
              <h4 style={{ fontWeight: '800', margin: 0 }}>Emotional Pulse (AI)</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Trajectory of your journal sentiment.</p>
            </div>
            <span style={{ 
              background: sentimentStatus === "Stable" ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
              color: sentimentStatus === "Stable" ? '#10b981' : '#ef4444',
              padding: '8px 16px', borderRadius: '100px', fontSize: '12px', fontWeight: '800'
            }}>
              {sentimentStatus}
            </span>
          </div>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={pulseData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                <XAxis dataKey="date" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide domain={['auto', 'auto']} />
                <Tooltip contentStyle={{ background: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: '12px' }} />
                <Line type="monotone" dataKey="sentiment" stroke="var(--primary)" strokeWidth={4} dot={{ r: 6, fill: 'var(--primary)', strokeWidth: 2, stroke: '#fff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export default PersonalInsights;