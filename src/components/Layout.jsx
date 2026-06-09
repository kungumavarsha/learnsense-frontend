import React, { useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { SettingsContext } from '../contexts/SettingsContext';
import { 
  BookOpen, 
  BarChart2, 
  Lightbulb, 
  Settings as SettingsIcon, 
  User, 
  LogOut, 
  Grid, 
  Search, 
  Bell, 
  Mail,
  Menu
} from 'lucide-react';

const Layout = ({ children }) => {
  const { settings } = useContext(SettingsContext);
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      // For now, navigate to courses with search parameter or just clear
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <Grid size={20} /> },
    { name: 'Courses', path: '/courses', icon: <BookOpen size={20} /> },
    { name: 'Progress', path: '/progress', icon: <BarChart2 size={20} /> },
    { name: 'Insights', path: '/insights', icon: <Lightbulb size={20} /> },
    { name: 'Settings', path: '/settings', icon: <SettingsIcon size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
  ];

  const userData = JSON.parse(localStorage.getItem('user'));

  return (
    <div style={{ display: 'flex', width: '100vw', height: '100vh', background: 'var(--sidebar-bg)', overflow: 'hidden' }}>
      
      {/* Sidebar */}
      <div style={{
        width: '280px',
        minWidth: '280px',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '2.5rem 0',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3.5rem', cursor: 'pointer', padding: '0 2rem' }} onClick={() => navigate('/')}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)', 
            width: '42px', 
            height: '42px', 
            borderRadius: '12px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            boxShadow: '0 8px 16px rgba(0,0,0,0.2)'
          }}>
            <BookOpen size={22} color="#fff" />
          </div>
          <h2 style={{ color: '#fff', fontSize: '1.5rem', margin: 0, fontWeight: '800', letterSpacing: '-0.5px' }}>LearnSense</h2>
        </div>
        
        {/* Navigation */}
        <nav style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingRight: '1rem' }}>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.2rem',
                  padding: '0.9rem 2rem',
                  textDecoration: 'none',
                  color: isActive ? '#fff' : 'rgba(255,255,255,0.6)',
                  background: isActive ? 'linear-gradient(90deg, rgba(79, 70, 229, 0.2) 0%, transparent 100%)' : 'transparent',
                  fontWeight: isActive ? '700' : '500',
                  transition: 'all 0.3s ease',
                  borderLeft: isActive ? '4px solid var(--primary)' : '4px solid transparent',
                  fontSize: '1rem'
                }}
              >
                <span style={{ color: isActive ? 'var(--primary)' : 'inherit' }}>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
        
        {/* User Card in Sidebar */}
        <div style={{ padding: '0 1.5rem', marginTop: 'auto' }}>
          <div style={{ 
            background: 'rgba(255,255,255,0.05)', 
            padding: '1.2rem', 
            borderRadius: '16px', 
            display: 'flex', 
            alignItems: 'center', 
            gap: '1rem',
            marginBottom: '1.5rem'
          }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 'bold' }}>
              {userData?.name?.charAt(0).toUpperCase() || 'S'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <p style={{ color: '#fff', fontSize: '0.9rem', fontWeight: '700', margin: 0, whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{userData?.name || 'Student'}</p>
              <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', margin: 0 }}>Active Learner</p>
            </div>
          </div>
          
          <button
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '0.8rem 1.2rem',
              width: '100%',
              borderRadius: '12px',
              border: 'none',
              background: 'transparent',
              color: 'rgba(255,255,255,0.6)',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: '600',
              transition: 'all 0.2s',
            }}
            onMouseOver={(e) => { e.currentTarget.style.color = '#ef4444'; e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'; }}
            onMouseOut={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.background = 'transparent'; }}
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column', 
        background: 'var(--bg-main)', 
        borderTopLeftRadius: '32px', 
        borderBottomLeftRadius: '32px',
        overflow: 'hidden',
        margin: '1rem 0 1rem 0',
        boxShadow: '-20px 0 60px rgba(0,0,0,0.1)'
      }}>
        
        {/* Top Navbar */}
        <header style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '1.2rem 3rem', 
          background: '#fff', 
          borderBottom: '1px solid var(--border)',
          zIndex: 5
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <Menu size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} />
            <h1 style={{ fontSize: '1.25rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
              {navItems.find(item => location.pathname === item.path)?.name || 'LearnSense'}
            </h1>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                placeholder="Search resources..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearch}
                style={{ 
                  padding: '0.7rem 1rem 0.7rem 2.8rem', 
                  borderRadius: '12px', 
                  border: '1px solid var(--border)', 
                  background: 'var(--bg-main)', 
                  outline: 'none', 
                  width: '320px',
                  fontSize: '0.9rem',
                  transition: 'all 0.2s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
              />
              <Search 
                size={18} 
                color="var(--text-muted)" 
                style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', cursor: 'pointer' }} 
                onClick={() => searchQuery.trim() && handleSearch({ key: 'Enter' })}
              />
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
              <div style={{ padding: '0.6rem', borderRadius: '10px', background: 'var(--bg-main)', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <Bell size={20} />
              </div>
              <div style={{ padding: '0.6rem', borderRadius: '10px', background: 'var(--bg-main)', cursor: 'pointer', color: 'var(--text-muted)' }}>
                <Mail size={20} />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main style={{ padding: '2.5rem 3.5rem', flex: 1, overflowY: 'auto' }}>
          {children}
        </main>

      </div>
    </div>
  );
};

export default Layout;
