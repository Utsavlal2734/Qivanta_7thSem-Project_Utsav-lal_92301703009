import React, { useState } from 'react';
import { Bell, HelpCircle, User } from 'lucide-react';

export default function Header({ 
  onOpenShortcuts,
  activeTab,
  isNavigating,
  userProfile 
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'AI Engine Active', desc: 'Real-time gesture accuracy 98.4%.', time: '2m ago', unread: true },
    { id: 2, title: 'MediaPipe Loaded', desc: '21-Point Hand Skeleton Ready.', time: '1h ago', unread: false }
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, unread: false })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <header style={{
      height: '64px',
      background: 'var(--bg-main)',
      borderBottom: '1px solid var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 var(--space-24)',
      position: 'sticky',
      top: 0,
      zIndex: 100
    }}>
      
      {/* Left: Official QIVANTA Brand Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
          <img 
            src="/qivanta_logo.png" 
            alt="QIVANTA Logo"
            className={isNavigating ? 'q-nav-loader' : ''}
            style={{
              height: '38px',
              width: 'auto',
              borderRadius: '8px',
              objectFit: 'contain',
              filter: 'drop-shadow(0 0 12px rgba(56, 189, 248, 0.45))'
            }}
          />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
              <span style={{ fontWeight: '800', fontSize: '17px', letterSpacing: '0.04em', color: 'var(--text-primary)' }}>
                QIVANTA
              </span>
              <span style={{
                fontSize: '10px',
                padding: '2px 6px',
                borderRadius: '999px',
                background: 'rgba(56, 189, 248, 0.12)',
                color: 'var(--primary)',
                border: '1px solid rgba(56, 189, 248, 0.25)',
                fontWeight: '600',
                letterSpacing: '0.05em'
              }}>
                v5.0 OS
              </span>
            </div>
            <div style={{ fontSize: '10px', color: 'var(--secondary)', letterSpacing: '0.08em', fontWeight: '600', textTransform: 'uppercase' }}>
              AI-Powered Gesture Translator
            </div>
          </div>
        </div>
      </div>

      {/* Right: Actions, Notifications & User Avatar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
        
        {/* Keyboard Shortcuts Trigger */}
        <button
          onClick={onOpenShortcuts}
          className="q-btn q-btn-ghost q-btn-sm"
          title="Keyboard Shortcuts (?)"
          style={{ width: '36px', padding: 0 }}
        >
          <HelpCircle size={17} />
        </button>

        {/* Notifications Popover Trigger */}
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="q-btn q-btn-ghost q-btn-sm"
            style={{ width: '36px', padding: 0, position: 'relative' }}
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '6px',
                right: '6px',
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                background: 'var(--primary)',
                boxShadow: '0 0 8px var(--primary)'
              }} />
            )}
          </button>

          {/* Notification Drawer */}
          {showNotifications && (
            <div className="q-card animate-fade-in" style={{
              position: 'absolute',
              top: '48px',
              right: 0,
              width: '320px',
              padding: 'var(--space-16)',
              zIndex: 200,
              background: '#0D131D',
              border: '1px solid var(--border-subtle)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-12)' }}>
                <span style={{ fontWeight: '600', fontSize: '14px' }}>Notifications</span>
                <div style={{ display: 'flex', gap: 'var(--space-8)' }}>
                  {unreadCount > 0 && (
                    <button onClick={markAllAsRead} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '12px', cursor: 'pointer' }}>
                      Read all
                    </button>
                  )}
                  <button onClick={clearNotifications} style={{ background: 'none', border: 'none', color: 'var(--text-tertiary)', fontSize: '12px', cursor: 'pointer' }}>
                    Clear
                  </button>
                </div>
              </div>

              {notifications.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-20) 0', color: 'var(--text-tertiary)', fontSize: '13px' }}>
                  No notifications
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
                  {notifications.map(n => (
                    <div key={n.id} style={{
                      padding: 'var(--space-8) var(--space-12)',
                      borderRadius: 'var(--radius-input)',
                      background: n.unread ? 'rgba(56, 189, 248, 0.06)' : 'rgba(255, 255, 255, 0.02)',
                      borderLeft: n.unread ? '3px solid var(--primary)' : '3px solid transparent'
                    }}>
                      <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-primary)' }}>{n.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{n.desc}</div>
                      <div style={{ fontSize: '10px', color: 'var(--text-tertiary)', marginTop: '4px' }}>{n.time}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Vertical Divider */}
        <div style={{ width: '1px', height: '24px', background: 'var(--border-subtle)' }} />

        {/* User Profile Quick Pill */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', padding: '4px 8px', borderRadius: 'var(--radius-btn)', background: 'rgba(255, 255, 255, 0.04)' }}>
          <div style={{
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontWeight: '700',
            color: '#fff'
          }}>
            U
          </div>
          <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>
            Utsav
          </span>
        </div>

      </div>
    </header>
  );
}
