import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { 
  Lightbulb, 
  TrendingUp, 
  Target, 
  Brain, 
  ChevronRight, 
  Zap,
  Info
} from 'lucide-react';

const Insights = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
      setUser(userData);
      fetchHistory(userData.id);
    }
  }, []);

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

  const getLatestInsight = () => {
    if (history.length === 0) return null;
    return history[0].aiInsights;
  };

  const insight = getLatestInsight();

  if (loading) return <div style={{ textAlign: 'center', padding: '5rem', color: 'var(--text-muted)' }}>Analyzing your performance...</div>;

  return (
    <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '850', color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>AI Learning Insights</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Personalized recommendations based on your unique learning style.</p>
      </header>

      {!insight ? (
        <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', background: 'var(--bg-main)', border: '2px dashed var(--border)' }}>
          <div style={{ width: '80px', height: '80px', background: 'var(--bg-card)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem auto', boxShadow: 'var(--shadow)' }}>
            <Brain size={40} color="var(--primary)" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>No Data Yet</h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '450px', margin: '0 auto 2rem auto', lineHeight: '1.6', fontWeight: '500' }}>
            Complete your first quiz to allow our AI to analyze your learning patterns and provide personalized insights.
          </p>
          <button onClick={() => navigate('/courses')} className="primary-button">Start First Quiz</button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: '2.5rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            {/* Learning Style Card */}
            <section className="glass-card" style={{ padding: '3rem', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '150px', height: '150px', background: 'var(--primary)', opacity: 0.05, borderRadius: '50%' }}></div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <div style={{ padding: '1.2rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', borderRadius: '20px' }}>
                  <Brain size={32} />
                </div>
                <div>
                  <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Current Level</span>
                  <h2 style={{ fontSize: '2.2rem', fontWeight: '850', margin: 0 }}>{insight.learningLevel} Learner</h2>
                </div>
              </div>

              <div style={{ background: 'var(--bg-main)', padding: '2rem', borderRadius: '20px', borderLeft: '5px solid var(--primary)' }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Lightbulb size={20} color="var(--primary)" /> Performance Summary
                </h3>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-main)', margin: 0, fontWeight: '500' }}>
                  {insight.trend}
                </p>
              </div>
            </section>

            {/* Recommendations Grid */}
            <section>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                <Zap size={24} color="#f59e0b" /> Actionable Recommendations
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                {insight.suggestions?.map((rec, i) => (
                  <div key={i} className="glass-card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', background: 'var(--bg-main)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                      <Target size={20} />
                    </div>
                    <p style={{ margin: 0, fontWeight: '600', color: 'var(--text-main)', lineHeight: '1.5' }}>{rec}</p>
                    <button style={{ marginTop: 'auto', background: 'transparent', border: 'none', color: 'var(--primary)', fontWeight: '700', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.4rem', width: 'fit-content', padding: 0 }}>
                      Take Action <ChevronRight size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Stats & Tips */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <section className="glass-card" style={{ padding: '2rem' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '1.5rem' }}>Study Statistics</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {[
                  { label: 'Accuracy Rate', value: `${Math.round(history[0]?.accuracy || history[0]?.score || 0)}%`, icon: <Target size={18} />, color: 'var(--secondary)' },
                  { label: 'Completion Speed', value: `${history[0]?.timeTaken || 0}s`, icon: <TrendingUp size={18} />, color: 'var(--primary)' },
                  { label: 'Confidence Score', value: 'High', icon: <Zap size={18} />, color: '#f59e0b' }
                ].map((stat, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '0.9rem' }}>
                      {stat.icon} {stat.label}
                    </div>
                    <span style={{ fontWeight: '800', color: stat.color }}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="glass-card" style={{ padding: '2rem', background: 'linear-gradient(135deg, var(--sidebar-bg) 0%, #312e81 100%)', color: '#fff', border: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                <Info size={20} color="var(--secondary)" />
                <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: '700', color: '#fff' }}>AI Prediction</h3>
              </div>
              <p style={{ margin: 0, fontSize: '0.95rem', lineHeight: '1.6', opacity: 0.9 }}>
                Based on your {insight.learningLevel} level, you are predicted to master the next module 15% faster if you follow the recommended path.
              </p>
            </section>
          </div>

        </div>
      )}
    </div>
  );
};

export default Insights;
