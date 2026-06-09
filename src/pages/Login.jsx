import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, ArrowRight, Sparkles, BookOpen } from 'lucide-react';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const { data } = await axios.post(`https://learnsense-backend.onrender.com${endpoint}`, formData);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      background: 'var(--bg-main)',
      fontFamily: 'var(--font-sans)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative Background Elements */}
      <div style={{ position: 'absolute', top: '-10%', left: '-5%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(79, 70, 229, 0.08) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }}></div>
      <div style={{ position: 'absolute', bottom: '-10%', right: '-5%', width: '40%', height: '40%', background: 'radial-gradient(circle, rgba(16, 185, 129, 0.08) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }}></div>

      <div style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        alignItems: 'center',
        padding: '2rem'
      }}>
        
        {/* Left Side: Branding/Value Prop */}
        <div style={{ padding: '4rem' }}>
          <div 
            onClick={() => navigate('/')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', cursor: 'pointer', marginBottom: '3rem' }}
          >
            <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '10px' }}>
              <BookOpen size={24} color="#fff" />
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>LearnSense</h2>
          </div>

          <h1 style={{ fontSize: '3.5rem', fontWeight: '850', lineHeight: '1.1', marginBottom: '1.5rem', letterSpacing: '-1.5px' }}>
            Elevate Your <span className="gradient-text">Learning Experience</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: '1.6', fontWeight: '500', maxWidth: '450px' }}>
            Join thousands of students mastering new skills with personalized AI guidance and real-time insights.
          </p>

          <div style={{ marginTop: '3rem', display: 'flex', gap: '2rem' }}>
            <div>
              <h4 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>10k+</h4>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>Active Learners</p>
            </div>
            <div style={{ width: '1px', background: 'var(--border)' }}></div>
            <div>
              <h4 style={{ fontSize: '1.5rem', fontWeight: '800', margin: '0 0 0.5rem 0' }}>50+</h4>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>AI Courses</p>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="glass-card" style={{ 
            width: '100%', 
            maxWidth: '450px', 
            padding: '3.5rem',
            background: '#fff',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.08)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '100px', fontWeight: '700', fontSize: '0.85rem', marginBottom: '1rem' }}>
                <Sparkles size={14} /> {isLogin ? 'Welcome Back' : 'Start Your Journey'}
              </div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: '800', margin: 0 }}>{isLogin ? 'Sign In' : 'Create Account'}</h2>
            </div>

            {error && (
              <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '1rem', borderRadius: '12px', fontSize: '0.9rem', fontWeight: '600', marginBottom: '1.5rem', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {!isLogin && (
                <div style={{ position: 'relative' }}>
                  <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" name="name" placeholder="Full Name" 
                    value={formData.name} onChange={handleChange} required 
                    style={inputStyle} 
                  />
                </div>
              )}
              
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="email" name="email" placeholder="Email Address" 
                  value={formData.email} onChange={handleChange} required 
                  style={inputStyle} 
                />
              </div>

              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input 
                  type="password" name="password" placeholder="Password" 
                  value={formData.password} onChange={handleChange} required 
                  style={inputStyle} 
                />
              </div>

              {isLogin && (
                <p style={{ textAlign: 'right', margin: '-0.5rem 0 0.5rem 0', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '700', cursor: 'pointer' }}>
                  Forgot Password?
                </p>
              )}

              <button 
                type="submit" 
                disabled={loading}
                className="primary-button" 
                style={{ 
                  padding: '1rem', 
                  fontSize: '1rem', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '0.8rem',
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer'
                }}
              >
                {loading ? 'Authenticating...' : (isLogin ? 'Sign In' : 'Create Account')}
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div style={{ marginTop: '2.5rem', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: '500' }}>
                {isLogin ? "Don't have an account?" : "Already have an account?"} 
                <span 
                  onClick={() => setIsLogin(!isLogin)}
                  style={{ color: 'var(--primary)', fontWeight: '800', cursor: 'pointer', marginLeft: '0.5rem' }}
                >
                  {isLogin ? 'Sign Up Free' : 'Sign In'}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const inputStyle = {
  width: '100%',
  padding: '1rem 1rem 1rem 3rem',
  borderRadius: '12px',
  border: '1.5px solid var(--border)',
  background: 'var(--bg-main)',
  color: 'var(--text-main)',
  fontSize: '0.95rem',
  fontWeight: '600',
  transition: 'all 0.2s',
  outline: 'none'
};

export default Login;
