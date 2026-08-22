import React from 'react';
import { Home, Video, BookOpen, BarChart2, Info } from 'lucide-react';

export default function Sidebar({
  activeTab,
  setActiveTab
}) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'translate', label: 'Live Translate', icon: Video },
    { id: 'dictionary', label: 'Dictionary', icon: BookOpen },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'about', label: 'About', icon: Info }
  ];

  return (
    <aside id="app-sidebar" style={{
      width: '240px',
      background: 'var(--bg-sidebar)',
      borderRight: '1px solid var(--border-subtle)',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      flexShrink: 0,
      minHeight: '100vh',
      padding: '24px 16px'
    }}>
      
      {/* Top Section: Branding + Nav */}
      <div>
        
        {/* Brand Logo & Hindi Script Subtitle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '36px', paddingLeft: '8px' }}>
          <img
            src="/qivanta_logo.png"
            alt="Qivanta Logo"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              objectFit: 'contain'
            }}
          />
          <div>
            <div style={{ fontSize: '20px', fontWeight: '800', color: '#FFF', letterSpacing: '-0.02em', lineHeight: '1.1' }}>
              Qivanta
            </div>
            <div style={{ fontSize: '13px', color: '#22D3EE', fontWeight: '600', marginTop: '1px' }}>
              किवांता
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  background: isActive ? '#1A0C22' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#94A3B8',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: isActive ? '600' : '500',
                  textDecoration: isActive ? 'underline' : 'none',
                  textUnderlineOffset: '4px',
                  transition: 'all 150ms ease'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.04)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.background = 'transparent';
                }}
              >
                <Icon size={18} color={isActive ? '#FFFFFF' : '#94A3B8'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

      </div>

      {/* Bottom Section: User Profile & Sign Out Button */}
      <div style={{ paddingTop: '20px', borderTop: '1px solid var(--border-subtle)' }}>
        
        {/* User Card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', paddingLeft: '4px' }}>
          <div style={{
            width: '38px',
            height: '38px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #0EA5E9, #2563EB)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '800',
            fontSize: '13px',
            color: '#FFF'
          }}>
            UT
          </div>

          <div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#FFF' }}>
              Utsav Lal
            </div>
            <div style={{ fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
              Premium Member
            </div>
          </div>
        </div>

        {/* Red Sign Out Button */}
        <button className="q-btn-signout">
          SIGN OUT
        </button>

      </div>

    </aside>
  );
}
