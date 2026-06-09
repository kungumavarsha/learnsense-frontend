import React, { useContext, useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { SettingsContext } from '../contexts/SettingsContext';
import { Layout, Monitor, PenTool, Code, Coffee, GraduationCap, ChevronRight, Clock } from 'lucide-react';

const Courses = () => {
  const { settings } = useContext(SettingsContext);
  const navigate = useNavigate();
  const location = useLocation();
  const query = new URLSearchParams(location.search).get('search')?.toLowerCase() || '';

  const [courseProgress, setCourseProgress] = useState({
    frontend: 0,
    mern: 0,
    uiux: 0,
    python: 0,
    java: 0
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
      if (userData.progress) {
        setCourseProgress(userData.progress);
      }
      fetchProgress(userData.id);
    }
  }, []);

  const fetchProgress = async (userId) => {
    try {
      const res = await axios.get(`https://learnsense-backend.onrender.com/api/auth/profile/${userId}`);
      if (res.data.progress) {
        setCourseProgress(res.data.progress);
        const currentLocal = JSON.parse(localStorage.getItem('user'));
        localStorage.setItem('user', JSON.stringify({ ...currentLocal, progress: res.data.progress }));
      }
    } catch (err) {
      console.error("Error fetching progress:", err);
    }
  };

  const courses = [
    { id: 'frontend', title: 'Front End Development', level: 'Beginner', duration: '12 Hours', students: '1.2k', icon: <Layout size={28} />, color: '#10b981' },
    { id: 'mern', title: 'MERN Stack', level: 'Advanced', duration: '24 Hours', students: '850', icon: <Monitor size={28} />, color: '#4f46e5' },
    { id: 'uiux', title: 'UI/UX Design', level: 'Beginner', duration: '10 Hours', students: '2.1k', icon: <PenTool size={28} />, color: '#8b5cf6' },
    { id: 'python', title: 'Python Programming', level: 'Intermediate', duration: '15 Hours', students: '3.4k', icon: <Code size={28} />, color: '#f59e0b' },
    { id: 'java', title: 'Java Programming', level: 'Intermediate', duration: '18 Hours', students: '1.5k', icon: <Coffee size={28} />, color: '#ef4444' },
  ];

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(query) || 
    course.level.toLowerCase().includes(query)
  );

  return (
    <div style={{ width: '100%' }}>
      <header style={{ marginBottom: '3.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '850', marginBottom: '0.5rem', color: 'var(--text-main)', letterSpacing: '-0.02em' }}>Available Courses</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', fontWeight: '500' }}>Choose a path and start your journey towards mastery.</p>
        </div>
        <div style={{ 
          background: 'rgba(16, 185, 129, 0.1)', 
          padding: '0.8rem 1.5rem', 
          borderRadius: '15px', 
          display: 'flex', 
          alignItems: 'center', 
          gap: '0.8rem',
          border: '1px solid rgba(16, 185, 129, 0.2)'
        }}>
          <GraduationCap color="var(--secondary)" size={24} />
          <span style={{ color: 'var(--secondary)', fontWeight: '700' }}>Active Learning</span>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '2.5rem' }}>
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => {
            const progress = courseProgress[course.id] || 0;
            return (
              <div 
                key={course.id} 
                onClick={() => navigate(`/courses/${course.id}`)}
                className="glass-card"
                style={{
                  padding: '2.5rem',
                  cursor: 'pointer',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-8px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                }}
              >
                {/* Decorative Circle */}
                <div style={{ position: 'absolute', top: '-40px', right: '-40px', width: '120px', height: '120px', background: course.color, opacity: 0.05, borderRadius: '50%' }}></div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2.5rem' }}>
                  <div style={{ 
                    width: '64px', height: '64px',
                    background: `${course.color}15`, 
                    color: course.color,
                    borderRadius: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: `0 8px 16px ${course.color}10`
                  }}>
                    {course.icon}
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-main)' }}>{course.title}</h3>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.4rem' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase' }}>{course.level}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.3rem' }}><Clock size={12} /> {course.duration}</span>
                    </div>
                  </div>
                </div>
                
                <div style={{ marginTop: 'auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.8rem', alignItems: 'flex-end' }}>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '700' }}>Overall Progress</span>
                    <span style={{ fontSize: '1.1rem', color: 'var(--secondary)', fontWeight: '800' }}>{progress}%</span>
                  </div>
                  <div style={{ width: '100%', background: 'var(--bg-main)', height: '10px', borderRadius: '5px', overflow: 'hidden' }}>
                    <div style={{ 
                      width: `${progress}%`, 
                      background: `linear-gradient(90deg, ${course.color} 0%, var(--secondary) 100%)`, 
                      height: '100%',
                      borderRadius: '5px',
                      transition: 'width 1.5s cubic-bezier(0.4, 0, 0.2, 1)'
                    }}></div>
                  </div>
                </div>

                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                     <div style={{ display: 'flex', marginLeft: '5px' }}>
                       {[1,2,3].map(i => (
                         <div key={i} style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--border)', border: '2px solid #fff', marginLeft: '-8px' }}></div>
                       ))}
                     </div>
                     <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: '600' }}>+{course.students} students</span>
                  </div>
                  <button style={{ background: 'transparent', border: 'none', color: 'var(--primary)', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.9rem' }}>
                    View Details <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '5rem', background: 'var(--bg-card)', borderRadius: '24px', border: '2px dashed var(--border)' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '800', marginBottom: '1rem' }}>No courses found</h3>
            <p style={{ color: 'var(--text-muted)', fontWeight: '500' }}>Try searching for a different keyword or level.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Courses;
