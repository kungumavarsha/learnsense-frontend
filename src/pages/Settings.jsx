import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { SettingsContext } from '../contexts/SettingsContext';
import { 
  User, 
  Bell, 
  Shield, 
  Moon, 
  Sun, 
  Globe, 
  Monitor, 
  Database,
  ChevronRight,
  Palette,
  Check
} from 'lucide-react';

const Settings = () => {
  const { settings, updateSettings } = useContext(SettingsContext);
  const navigate = useNavigate();

  const sections = [
    {
      title: 'Account',
      icon: <User size={20} />,
      items: [
        { 
          name: 'Profile Information', 
          desc: 'Update your personal details', 
          action: 'Manage',
          onClick: () => navigate('/profile')
        },
        { 
          name: 'Notifications', 
          desc: 'Manage your in-app notifications', 
          component: (
            <button 
              onClick={() => updateSettings({ notifications: !settings.notifications })}
              style={{ 
                border: 'none', 
                background: settings.notifications ? 'var(--secondary)' : 'var(--border)', 
                color: '#fff',
                width: '44px', height: '24px', borderRadius: '12px', position: 'relative',
                transition: 'all 0.3s'
              }}
            >
              <div style={{ 
                width: '18px', height: '18px', background: '#fff', borderRadius: '50%',
                position: 'absolute', top: '3px', left: settings.notifications ? '23px' : '3px',
                transition: 'all 0.3s'
              }}></div>
            </button>
          )
        }
      ]
    },
    {
      title: 'Appearance',
      icon: <Palette size={20} />,
      items: [
        { 
          name: 'Theme Mode', 
          desc: 'Switch between light and dark mode', 
          component: (
            <div style={{ display: 'flex', background: 'var(--bg-main)', borderRadius: '10px', padding: '0.3rem' }}>
              <button 
                onClick={() => updateSettings({ theme: 'light' })}
                style={{ 
                  border: 'none', background: settings.theme === 'light' ? '#fff' : 'transparent', 
                  color: settings.theme === 'light' ? 'var(--primary)' : 'var(--text-muted)',
                  padding: '0.4rem 0.8rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700', fontSize: '0.85rem',
                  boxShadow: settings.theme === 'light' ? 'var(--shadow-sm)' : 'none'
                }}
              >
                <Sun size={14} /> Light
              </button>
              <button 
                onClick={() => updateSettings({ theme: 'dark' })}
                style={{ 
                  border: 'none', background: settings.theme === 'dark' ? 'var(--sidebar-bg)' : 'transparent', 
                  color: settings.theme === 'dark' ? '#fff' : 'var(--text-muted)',
                  padding: '0.4rem 0.8rem', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: '700', fontSize: '0.85rem'
                }}
              >
                <Moon size={14} /> Dark
              </button>
            </div>
          )
        },
        { 
          name: 'Font Size', 
          desc: 'Adjust the application text size', 
          component: (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {['small', 'medium', 'large'].map(size => (
                <button 
                  key={size}
                  onClick={() => updateSettings({ fontSize: size })}
                  style={{ 
                    border: '1px solid var(--border)', 
                    background: settings.fontSize === size ? 'var(--primary)' : 'var(--bg-main)',
                    color: settings.fontSize === size ? '#fff' : 'var(--text-main)',
                    padding: '0.4rem 0.8rem', borderRadius: '8px', fontSize: '0.8rem', fontWeight: '700',
                    textTransform: 'capitalize'
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
          )
        }
      ]
    },
    {
      title: 'Security',
      icon: <Shield size={20} />,
      items: [
        { name: 'Change Password', desc: 'Update your security credentials', action: 'Change' },
        { name: 'Two-Factor Authentication', desc: 'Add an extra layer of security', action: 'Setup' }
      ]
    }
  ];

  return (
    <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '850', color: 'var(--text-main)', letterSpacing: '-0.02em', marginBottom: '0.5rem' }}>Settings</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Manage your account, preferences, and system configurations.</p>
      </header>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        {sections.map((section, idx) => (
          <section key={idx}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1.5rem', color: 'var(--primary)' }}>
              {section.icon}
              <h2 style={{ fontSize: '1.25rem', fontWeight: '800', margin: 0, color: 'var(--text-main)' }}>{section.title}</h2>
            </div>
            
            <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
              {section.items.map((item, i) => (
                <div key={i} style={{ 
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                  padding: '1.5rem 2rem', borderBottom: i < section.items.length - 1 ? '1px solid var(--border)' : 'none',
                  transition: 'background 0.2s'
                }}>
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.05rem', fontWeight: '700', color: 'var(--text-main)' }}>{item.name}</h4>
                    <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: '500' }}>{item.desc}</p>
                  </div>
                  
                  {item.component ? item.component : (
                    <button 
                      onClick={item.onClick}
                      style={{ background: 'var(--bg-main)', border: '1px solid var(--border)', padding: '0.5rem 1rem', borderRadius: '10px', fontSize: '0.9rem', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                      {item.action} <ChevronRight size={16} color="var(--text-muted)" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}

        <div style={{ padding: '2rem', background: 'rgba(239, 68, 68, 0.08)', borderRadius: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <div>
            <h4 style={{ margin: 0, color: '#991b1b', fontWeight: '800', fontSize: '1.1rem' }}>Danger Zone</h4>
            <p style={{ margin: 0, color: '#b91c1c', fontSize: '0.9rem', fontWeight: '500' }}>Irreversible actions for your account.</p>
          </div>
          <button style={{ background: '#ef4444', color: '#fff', border: 'none', padding: '0.7rem 1.5rem', borderRadius: '12px', fontWeight: '700', boxShadow: '0 4px 12px rgba(239, 68, 68, 0.2)' }}>
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
