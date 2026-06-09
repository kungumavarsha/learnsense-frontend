import React, { useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { SettingsContext } from '../contexts/SettingsContext';
import { 
  Trophy, 
  Target, 
  Clock, 
  TrendingUp, 
  CheckCircle2, 
  BookOpen, 
  Zap,
  Star,
  ShieldCheck
} from 'lucide-react';

const Progress = () => {
  const { settings } = useContext(SettingsContext);
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
      setUser(userData);
      fetchUser(userData.id);
      fetchHistory(userData.id);
    }
  }, []);

  const fetchUser = async (userId) => {
    try {
      const res = await axios.get(`https://learnsense-backend.onrender.com/api/auth/profile/${userId}`);
      setUser(res.data);
      const currentLocal = JSON.parse(localStorage.getItem('user'));
      localStorage.setItem('user', JSON.stringify({ ...currentLocal, ...res.data, id: res.data._id }));
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  const fetchHistory = async (userId) => {
    try {
      const res = await axios.get(`https://learnsense-backend.onrender.com/api/quiz/history/${userId}`);
      setHistory(res.data);
    } catch (err) {
      console.error("Error fetching history:", err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = () => {
    if (!history.length) return { avgScore: 0, totalCorrect: 0, avgTime: 0 };
    const totalScore = history.reduce((acc, curr) => acc + curr.score, 0);
    const totalCorrect = history.reduce((acc, curr) => acc + curr.correctAnswers, 0);
    const totalTime = history.reduce((acc, curr) => acc + curr.timeTaken, 0);
    return {
      avgScore: Math.round(totalScore / history.length),
      totalCorrect,
      avgTime: Math.round(totalTime / history.length)
    };
  };

  const stats = calculateStats();

  const achievements = [
    { id: 1, title: 'First Steps', desc: 'Completed your first quiz', icon: <Zap size={22} />, unlocked: history.length > 0 },
    { id: 2, title: 'Top Performer', desc: 'Achieved a score of 100%', icon: <Star size={22} />, unlocked: history.some(h => h.score === 100) },
    { id: 3, title: 'Knowledge Seeker', desc: 'Attempted 5 or more quizzes', icon: <BookOpen size={22} />, unlocked: history.length >= 5 },
    { id: 4, title: 'Speed Demon', desc: 'Completed a quiz in under 30s', icon: <Clock size={22} />, unlocked: history.some(h => h.timeTaken < 30) },
    { id: 5, title: 'Master Mind', desc: 'Finished a full course (100%)', icon: <ShieldCheck size={22} />, unlocked: user && Object.values(user.progress || {}).some(p => p === 100) },
  ];

  const courseNames = {
    frontend: 'Front End Development',
    mern: 'MERN Stack',
    uiux: 'UI/UX Design',
    python: 'Python Programming',
    java: 'Java Programming'
  };

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-muted)' }}>Loading your progress...</div>;

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '850', color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>Learning Analytics</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Track your performance and earn achievements.</p>
      </header>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
        {[
          { label: 'Avg. Quiz Score', value: `${stats.avgScore}%`, icon: <Target size={24} />, color: 'var(--primary)', bg: 'rgba(79, 70, 229, 0.1)' },
          { label: 'Total Correct', value: stats.totalCorrect, icon: <Trophy size={24} />, color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
          { label: 'Avg. Time', value: `${stats.avgTime}s`, icon: <Clock size={24} />, color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.1)' },
          { label: 'Quizzes Done', value: history.length, icon: <TrendingUp size={24} />, color: 'var(--secondary)', bg: 'rgba(16, 185, 129, 0.1)' },
        ].map((stat, i) => (
          <div key={i} className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
              <div style={{ background: stat.bg, color: stat.color, padding: '0.8rem', borderRadius: '14px', display: 'flex' }}>{stat.icon}</div>
              <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>{stat.label}</span>
            </div>
            <h2 style={{ fontSize: '2.2rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>{stat.value}</h2>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Course Progress & Certificates */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          <section className="glass-card" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <BookOpen size={24} color="var(--primary)" /> Course Mastery
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {user && Object.entries(user.progress || {}).map(([key, value]) => (
                <div key={key}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <span style={{ fontWeight: '700', color: 'var(--text-main)', fontSize: '1.05rem' }}>{courseNames[key] || key}</span>
                    <span style={{ color: 'var(--secondary)', fontWeight: '800' }}>{value}%</span>
                  </div>
                  <div style={{ height: '12px', background: 'var(--bg-main)', borderRadius: '6px', overflow: 'hidden' }}>
                    <div style={{ 
                      height: '100%', 
                      width: `${value}%`, 
                      background: 'linear-gradient(90deg, var(--primary) 0%, var(--secondary) 100%)', 
                      transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      borderRadius: '6px'
                    }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>


        </div>

        {/* Achievements & Activity */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <section className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '2rem' }}>Achievements</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {achievements.map((ach) => (
                <div key={ach.id} style={{ 
                  display: 'flex', alignItems: 'center', gap: '1rem', 
                  opacity: ach.unlocked ? 1 : 0.4,
                }}>
                  <div style={{ 
                    background: ach.unlocked ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--border)', 
                    color: '#fff', padding: '0.8rem', borderRadius: '14px', display: 'flex'
                  }}>
                    {ach.icon}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: '800' }}>{ach.title}</h4>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '500' }}>{ach.desc}</p>
                  </div>
                  {ach.unlocked && <CheckCircle2 size={20} color="var(--secondary)" />}
                </div>
              ))}
            </div>
          </section>

          <section className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '800', marginBottom: '2rem' }}>Recent Quizzes</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {history.slice(0, 5).map((h, i) => (
                <div key={i} style={{ paddingBottom: '1rem', borderBottom: i < 4 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                    <span style={{ fontWeight: '700', fontSize: '0.95rem' }}>
                      {courseNames[h.topic.split('_')[0]] || h.topic}
                    </span>
                    <span style={{ color: h.score >= 70 ? 'var(--secondary)' : '#f59e0b', fontWeight: '800', fontSize: '1rem' }}>{Math.round(h.score)}%</span>
                  </div>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>{new Date(h.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
              ))}
              {history.length === 0 && <p style={{ color: 'var(--text-muted)', textAlign: 'center', fontWeight: '600' }}>No quiz data yet.</p>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Progress;
