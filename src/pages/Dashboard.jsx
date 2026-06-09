import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Cell } from 'recharts';
import { BookOpen, Flame, Target, CheckCircle, ChevronLeft, ChevronRight, TrendingUp, Award } from 'lucide-react';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(userData);
    fetchUser(userData.id);
  }, [navigate]);

  const fetchUser = async (userId) => {
    try {
      const res = await axios.get(`https://learnsense-backend.onrender.com/api/auth/profile/${userId}`);
      setUser(res.data);
      const currentLocal = JSON.parse(localStorage.getItem('user'));
      localStorage.setItem('user', JSON.stringify({ ...currentLocal, ...res.data, id: res.data._id }));
    } catch (err) {
      console.error("Error fetching user data:", err);
    }
  };

  const [stats, setStats] = useState({ courses: 0, lessons: 0 });

  useEffect(() => {
    if (user && user.progress) {
      const progress = user.progress;
      const enrolled = Object.values(progress).filter(p => p > 0).length;
      const totalLessons = Object.values(progress).reduce((acc, curr) => acc + (curr / 20), 0);
      setStats({ courses: enrolled, lessons: Math.floor(totalLessons) });
    }
  }, [user]);

  const statCards = [
    { title: 'Courses Enrolled', value: stats.courses.toString(), icon: <BookOpen size={22} />, color: 'var(--primary)', bg: 'rgba(79, 70, 229, 0.1)' },
    { title: 'Total Points', value: '24,542', icon: <Award size={22} />, color: 'var(--secondary)', bg: 'rgba(16, 185, 129, 0.1)' },
    { title: 'Study Streak', value: '7 Days', icon: <Flame size={22} />, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
    { title: 'Lessons Done', value: stats.lessons.toString(), icon: <CheckCircle size={22} />, color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.1)' },
  ];

  const barData = [
    { name: 'Theory', value: 80, color: 'var(--primary)' },
    { name: 'Quiz', value: 60, color: 'var(--secondary)' },
    { name: 'Average', value: 65, color: 'var(--accent)' },
  ];

  return (
    <div style={{ width: '100%' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.25rem', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 0.5rem 0' }}>
          Welcome back, {user?.name || 'Student'}! 👋
        </h1>
        <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Your learning journey is looking great today.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {statCards.map((stat, idx) => (
          <div key={idx} className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
            <div style={{ width: '56px', height: '56px', borderRadius: '16px', background: stat.bg, color: stat.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.025em' }}>{stat.title}</p>
              <h3 style={{ margin: '0.2rem 0 0 0', fontSize: '1.6rem', fontWeight: '800', color: 'var(--text-main)' }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem' }}>
        
        {/* Analytics Section */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: '700' }}>Learning Performance</h3>
              <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.85rem', color: 'var(--text-muted)' }}>Progress overview for current courses</p>
            </div>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ padding: '0.5rem 1rem', borderRadius: '8px', background: 'var(--bg-main)', fontSize: '0.85rem', fontWeight: '600', color: 'var(--primary)' }}>Weekly</div>
            </div>
          </div>
          
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12, fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12, fontWeight: 600 }} />
                <Bar dataKey="value" barSize={40} radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Calendar & Activities */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.15rem', fontWeight: '700' }}>Upcoming Goals</h3>
              <TrendingUp size={18} color="var(--primary)" />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {[
                { title: 'Complete React Quiz', time: 'Today, 4:00 PM', status: 'Pending', color: 'var(--primary)' },
                { title: 'Study MERN Backend', time: 'Tomorrow, 10:00 AM', status: 'In Progress', color: 'var(--secondary)' },
                { title: 'UI Design Practice', time: '4 Oct, 2026', status: 'Not Started', color: 'var(--text-muted)' }
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--bg-main)', borderRadius: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: item.color }}></div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '700' }}>{item.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{item.time}</p>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: '700', color: item.color }}>{item.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ padding: '2rem', background: 'linear-gradient(135deg, var(--primary) 0%, #6366f1 100%)', color: '#fff', border: 'none' }}>
            <h3 style={{ margin: '0 0 1rem 0', fontSize: '1.2rem', fontWeight: '700', color: '#fff' }}>Pro Learning Tip</h3>
            <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.6', opacity: 0.9 }}>
              "Consistent 30-minute daily sessions are 4x more effective than one 5-hour study marathon. Keep your streak alive!"
            </p>
            <button style={{ marginTop: '1.5rem', background: '#fff', color: 'var(--primary)', border: 'none', padding: '0.6rem 1.2rem', borderRadius: '8px', fontWeight: '700', fontSize: '0.9rem' }}>
              View Analytics
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
