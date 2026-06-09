import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  User, 
  Mail, 
  Book, 
  Award, 
  Calendar, 
  Edit3, 
  Camera,
  Code2,
  Globe,
  MessageCircle,
  Save,
  X
} from 'lucide-react';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
      setUser(userData);
      setFormData({ 
        name: userData.name || '', 
        email: userData.email || '' 
      });
    }
  }, []);

  const handleUpdate = async () => {
    try {
      const res = await axios.put(`https://learnsense-backend.onrender.com/api/auth/update/${user.id || user._id}`, formData);
      const updatedUser = { ...user, ...res.data, id: res.data._id || user.id };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile:", err);
    }
  };

  const stats = [
    { label: 'Courses', value: user?.progress ? (user.progress instanceof Map ? Array.from(user.progress.values()) : Object.values(user.progress)).filter(v => v > 0).length : 0, icon: <Book size={20} /> },
    { label: 'Quizzes', value: '12', icon: <User size={20} /> },
  ];

  if (!user) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading profile...</div>;

  return (
    <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Profile Header Card */}
      <div className="glass-card" style={{ padding: 0, overflow: 'hidden', marginBottom: '2.5rem' }}>
        <div style={{ height: '160px', background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', position: 'relative' }}>
          <button style={{ position: 'absolute', bottom: '1.5rem', right: '1.5rem', background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', padding: '0.6rem 1.2rem', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600', backdropFilter: 'blur(10px)' }}>
            <Camera size={18} /> Change Cover
          </button>
        </div>
        
        <div style={{ padding: '0 3rem 3rem 3rem', position: 'relative', marginTop: '-60px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: '150px', height: '150px', borderRadius: '40px', border: '6px solid #fff', background: 'var(--sidebar-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '3.5rem', fontWeight: '800', boxShadow: 'var(--shadow)' }}>
                {user?.name?.charAt(0).toUpperCase() || 'S'}
              </div>
              <div style={{ position: 'absolute', bottom: '5px', right: '5px', width: '36px', height: '36px', background: 'var(--primary)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', border: '3px solid #fff', cursor: 'pointer' }}>
                <Camera size={16} />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '1rem', paddingBottom: '0.5rem' }}>
              {!isEditing ? (
                <button 
                  onClick={() => setIsEditing(true)}
                  className="primary-button" 
                  style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
                >
                  <Edit3 size={18} /> Edit Profile
                </button>
              ) : (
                <>
                  <button 
                    onClick={() => setIsEditing(false)}
                    style={{ background: 'var(--bg-main)', border: '1px solid var(--border)', padding: '0.75rem 1.2rem', borderRadius: '12px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                  >
                    <X size={18} /> Cancel
                  </button>
                  <button 
                    onClick={handleUpdate}
                    className="primary-button" 
                    style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}
                  >
                    <Save size={18} /> Save Changes
                  </button>
                </>
              )}
            </div>
          </div>

          <div style={{ marginTop: '1.5rem' }}>
            {isEditing ? (
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                style={{ fontSize: '2rem', fontWeight: '850', width: '100%', padding: '0.5rem', borderRadius: '8px', border: '2px solid var(--primary)', marginBottom: '0.5rem' }}
              />
            ) : (
              <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: '850' }}>{user?.name || 'Student Name'}</h1>
            )}
            
            <p style={{ margin: '0.3rem 0 1.5rem 0', color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>
              Professional Learner
            </p>
            
            <div style={{ display: 'flex', gap: '2.5rem' }}>
              {stats.map((stat, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                  <div style={{ color: 'var(--primary)', opacity: 0.8 }}>{stat.icon}</div>
                  <div>
                    <span style={{ display: 'block', fontSize: '1.25rem', fontWeight: '800', color: 'var(--text-main)' }}>{stat.value}</span>
                    <span style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600' }}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2.5rem' }}>
        {/* About Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <section className="glass-card" style={{ padding: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: '800', marginBottom: '1.5rem' }}>Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
                <Mail size={18} color="var(--primary)" />
                {isEditing ? (
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ fontSize: '0.95rem', fontWeight: '500', padding: '0.4rem', borderRadius: '4px', border: '1px solid var(--border)', flex: 1 }}
                  />
                ) : (
                  <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>{user?.email || 'email@example.com'}</span>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-muted)' }}>
                <Calendar size={18} color="var(--primary)" />
                <span style={{ fontSize: '0.95rem', fontWeight: '500' }}>Joined Oct 2026</span>
              </div>
            </div>
            
            <div style={{ borderTop: '1px solid var(--border)', marginTop: '1.5rem', paddingTop: '1.5rem', display: 'flex', gap: '1rem' }}>
              {[<Code2 size={20} />, <Globe size={20} />, <MessageCircle size={20} />].map((icon, i) => (
                <div key={i} style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', cursor: 'pointer' }}>
                  {icon}
                </div>
              ))}
            </div>
          </section>

          <section className="glass-card" style={{ padding: '2rem', background: 'var(--sidebar-bg)', color: '#fff', border: 'none' }}>
            <h3 style={{ color: '#fff', fontSize: '1.1rem', marginBottom: '1rem' }}>Skill Proficiency</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {[
                { name: 'JavaScript', val: 85 },
                { name: 'React', val: 70 },
                { name: 'UI Design', val: 90 }
              ].map(skill => (
                <div key={skill.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.4rem', fontWeight: '600' }}>
                    <span>{skill.name}</span>
                    <span>{skill.val}%</span>
                  </div>
                  <div style={{ height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px' }}>
                    <div style={{ width: `${skill.val}%`, height: '100%', background: 'var(--secondary)', borderRadius: '3px' }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Content Section */}
        <section className="glass-card" style={{ padding: '2.5rem' }}>
          <h3 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '2rem' }}>About Me</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.8', fontSize: '1.05rem', fontWeight: '500', marginBottom: '2rem' }}>
            I am a passionate lifelong learner currently focusing on mastering the MERN stack and UI/UX design. I believe in the power of continuous improvement and data-driven learning. My goal is to become a full-stack developer who builds impactful digital products.
          </p>
          
          <h3 style={{ fontSize: '1.3rem', fontWeight: '800', marginBottom: '1.5rem' }}>Recent Achievements</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { title: 'HTML Mastery', date: '2 days ago', icon: '🏆' },
              { title: '7 Day Streak', date: 'Yesterday', icon: '🔥' },
              { title: 'Perfect Quiz', date: '3 days ago', icon: '⭐' },
              { title: 'New User', date: '1 week ago', icon: '🌱' }
            ].map((ach, i) => (
              <div key={i} style={{ padding: '1.2rem', borderRadius: '16px', background: 'var(--bg-main)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <span style={{ fontSize: '1.5rem' }}>{ach.icon}</span>
                <div>
                  <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: '700' }}>{ach.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>{ach.date}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Profile;
