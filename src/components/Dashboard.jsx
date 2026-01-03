import React, { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalProducts: 0,
  });

  // trigger to show cards after mount
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    fetchStats();
    // small timeout so browser paints initial state then animates
    const t = setTimeout(() => setVisible(true), 80);
    return () => clearTimeout(t);
  }, []);

  async function fetchStats() {
    try {
      const res = await fetch(`${API_URL}/stats`);
      const data = await res.json();
      setStats(data);
    } catch (e) {
      setStats({
        totalRevenue: 45000,
        totalOrders: 156,
        totalUsers: 89,
        totalProducts: 24,
      });
    }
  }

  const statCards = [
    { label: 'Total Revenue', value: `$${stats.totalRevenue.toLocaleString()}`, color: '#16a34a' }, // green-500
    { label: 'Total Orders', value: stats.totalOrders, color: '#2563eb' }, // blue-500
    { label: 'Total Users', value: stats.totalUsers, color: '#7c3aed' }, // purple-500
    { label: 'Total Products', value: stats.totalProducts, color: '#f97316' }, // orange-500
  ];

  return (
    <div>
      {/* Inline CSS so this works regardless of Tailwind */}
      <style>{`
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1.5rem;
        }
        @media(min-width:720px){
          .dashboard-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media(min-width:1100px){
          .dashboard-grid { grid-template-columns: repeat(4, 1fr); }
        }

        .card {
          background: #ffffff;
          padding: 1.5rem;
          border-radius: 0.75rem;
          box-shadow: 0 6px 18px rgba(15,23,42,0.06);
          opacity: 0;
          transform: translateY(18px) scale(0.995);
          will-change: transform, opacity;
        }

        /* keyframes */
        @keyframes slideUpFade {
          0% { opacity: 0; transform: translateY(18px) scale(0.995); }
          60% { opacity: 1; transform: translateY(-6px) scale(1.006); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* when visible, start animation (we apply inline style for delay) */
        .card.animate {
          animation-name: slideUpFade;
          animation-duration: 680ms;
          animation-timing-function: cubic-bezier(.2,.9,.25,1);
          animation-fill-mode: both;
        }

        .stat-badge {
          width: 3rem; height: 3rem; border-radius: 0.5rem;
          display:flex; align-items:center; justify-content:center; color: #fff; font-weight:700; font-size:1.1rem; margin-bottom:0.9rem;
        }

        .label { color: #6b7280; font-size:0.9rem; margin-bottom:0.3rem; }
        .value { font-size:1.5rem; font-weight:700; color:#0f172a; }
      `}</style>

      <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.25rem' }}>Dashboard</h1>

      <div className="dashboard-grid" style={{ marginBottom: '1.25rem' }}>
        {statCards.map((stat, idx) => {
          const delay = `${idx * 110}ms`; // stagger
          return (
            <div
              key={idx}
              className={`card ${visible ? 'animate' : ''}`}
              style={{ animationDelay: visible ? delay : '0ms' }}
            >
              <div className="stat-badge" style={{ background: stat.color }}>
                {String(stat.value).charAt(0)}
              </div>
              <div className="label">{stat.label}</div>
              <div className="value">{stat.value}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
