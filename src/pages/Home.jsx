import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Mic, Brain, Sparkles, ChevronRight, PlayCircle, Target, BarChart2 } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-main)', fontFamily: 'var(--font-sans)' }}>
      {/* Hero Section */}
      <nav style={{ padding: '2rem 10%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '10px' }}>
            <BookOpen size={24} color="#fff" />
          </div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>LearnSense</h2>
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <button 
            onClick={() => navigate('/login')}
            style={{ background: 'transparent', border: 'none', color: 'var(--text-main)', fontWeight: '700', fontSize: '1rem' }}
          >
            Sign In
          </button>
          <button 
            onClick={() => navigate('/login')}
            className="primary-button"
          >
            Get Started Free
          </button>
        </div>
      </nav>

      <main style={{ padding: '5rem 10%', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', padding: '0.5rem 1.2rem', borderRadius: '100px', fontWeight: '700', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            <Sparkles size={16} /> AI-Powered Learning
          </div>
          <h1 style={{ fontSize: '4.5rem', lineHeight: '1.1', fontWeight: '850', marginBottom: '1.5rem', letterSpacing: '-2px' }}>
            Master Any Skill with <span className="gradient-text">AI Guidance</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '3rem', lineHeight: '1.6', fontWeight: '500', maxWidth: '500px' }}>
            Personalized learning paths, voice-activated assessments, and real-time AI insights tailored to your unique learning style.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <button 
              onClick={() => navigate('/login')}
              className="primary-button" 
              style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}
            >
              Start Learning Now
            </button>
            <button 
              style={{ background: '#fff', border: '1px solid var(--border)', padding: '1.2rem 2rem', borderRadius: '14px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.1rem', boxShadow: 'var(--shadow-sm)' }}
            >
              <PlayCircle size={22} color="var(--primary)" /> Watch Demo
            </button>
          </div>
        </div>

        <div style={{ position: 'relative' }}>
          <div style={{ 
            width: '100%', 
            height: '500px', 
            background: 'linear-gradient(135deg, #fff 0%, var(--bg-main) 100%)', 
            borderRadius: '40px', 
            border: '8px solid #fff', 
            boxShadow: '0 20px 50px rgba(0,0,0,0.1)',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
             {/* Abstract AI Visual */}
             <div style={{ position: 'relative', width: '300px', height: '300px' }}>
               <div style={{ position: 'absolute', inset: 0, border: '2px solid var(--primary)', borderRadius: '50%', opacity: 0.2, animation: 'pulse 2s infinite' }}></div>
               <div style={{ position: 'absolute', inset: '20px', border: '2px solid var(--secondary)', borderRadius: '50%', opacity: 0.3, animation: 'pulse 3s infinite' }}></div>
               <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <Brain size={120} className="gradient-text" style={{ opacity: 0.8 }} />
               </div>
             </div>
          </div>
          
          {/* Floating Feature Cards */}
          <div className="glass-card" style={{ position: 'absolute', top: '10%', left: '-10%', padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '1rem', width: '220px' }}>
            <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '0.6rem', borderRadius: '10px' }}>
              <Mic size={20} color="var(--secondary)" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '800' }}>Voice Active</p>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Learn hands-free</p>
            </div>
          </div>

          <div className="glass-card" style={{ position: 'absolute', bottom: '15%', right: '-5%', padding: '1.2rem', display: 'flex', alignItems: 'center', gap: '1rem', width: '220px' }}>
            <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '0.6rem', borderRadius: '10px' }}>
              <Sparkles size={20} color="#f59e0b" />
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: '800' }}>Smart Insights</p>
              <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Real-time analytics</p>
            </div>
          </div>
        </div>
      </main>

      {/* Feature Grid */}
      <section style={{ padding: '5rem 10%', background: '#fff' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', fontWeight: '850', marginBottom: '4rem' }}>Revolutionizing How You <span className="gradient-text">Master Skills</span></h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
          {[
            { title: 'Personalized Paths', desc: 'Our AI analyzes your performance to create a custom curriculum just for you.', icon: <Target size={32} /> },
            { title: 'Voice Interaction', desc: 'Practice and take quizzes using your voice, perfect for on-the-go learning.', icon: <Mic size={32} /> },
            { title: 'Data-Driven Insights', desc: 'Get deep analytics on your learning style, strengths, and areas to improve.', icon: <BarChart2 size={32} /> }
          ].map((feature, i) => (
            <div key={i} style={{ padding: '3rem', borderRadius: '30px', background: 'var(--bg-main)', border: '1px solid var(--border)' }}>
              <div style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>{feature.icon}</div>
              <h3 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '1rem' }}>{feature.title}</h3>
              <p style={{ color: 'var(--text-muted)', lineHeight: '1.6', fontWeight: '500' }}>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer style={{ padding: '4rem 10%', textAlign: 'center', borderTop: '1px solid var(--border)' }}>
        <p style={{ color: 'var(--text-muted)', fontWeight: '600' }}>© 2026 LearnSense AI. All rights reserved.</p>
      </footer>
      
      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.1; }
          50% { transform: scale(1.1); opacity: 0.3; }
          100% { transform: scale(1); opacity: 0.1; }
        }
      `}</style>
    </div>
  );
};



export default Home;
