import React, { useState, useEffect } from 'react';
import { Search, Video, History, Star, BarChart3, Settings, User, HelpCircle, Command, Sparkles, Volume2 } from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, onSelectTab }) {
  const [query, setQuery] = useState('');

  const items = [
    { id: 'translate', title: 'Start Real-Time Translation', desc: 'Launch webcam & computer vision terminal', icon: Video, category: 'Navigation' },
    { id: 'dashboard', title: 'Go to Dashboard', desc: 'Overview, statistics, and quick actions', icon: Sparkles, category: 'Navigation' },
    { id: 'history', title: 'Open Translation History', desc: 'View past recorded sessions and transcripts', icon: History, category: 'Navigation' },
    { id: 'saved', title: 'View Saved Gestures', desc: 'Access your favorite gesture collection', icon: Star, category: 'Navigation' },
    { id: 'analytics', title: 'View AI Analytics', desc: 'Accuracy metrics, charts & landmark heatmaps', icon: BarChart3, category: 'Analytics' },
    { id: 'profile', title: 'User Profile & Achievements', desc: 'Manage user credentials and streaks', icon: User, category: 'Account' },
    { id: 'settings', title: 'System Settings', desc: 'Configure speech TTS, accessibility & video feed', icon: Settings, category: 'System' },
    { id: 'help', title: 'Help & Shortcuts', desc: 'User manual and keyboard shortcuts reference', icon: HelpCircle, category: 'Help' }
  ];

  const filteredItems = items.filter(item => 
    item.title.toLowerCase().includes(query.toLowerCase()) || 
    item.desc.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Trigger handled in parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(5, 7, 10, 0.75)',
      backdropFilter: 'blur(12px)',
      zIndex: 1000,
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center',
      paddingTop: '100px'
    }} onClick={onClose}>
      
      <div 
        className="q-card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '620px',
          background: '#0D131D',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-card)',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,0.7), 0 0 30px rgba(56,189,248,0.2)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-12)',
          padding: 'var(--space-16) var(--space-20)',
          borderBottom: '1px solid var(--border-subtle)'
        }}>
          <Search size={20} color="var(--primary)" />
          <input
            type="text"
            placeholder="Type a command or search QIVANTA OS..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            style={{
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '16px',
              width: '100%'
            }}
          />
          <kbd className="font-mono" style={{
            fontSize: '11px',
            padding: '2px 6px',
            borderRadius: '4px',
            background: 'rgba(255,255,255,0.08)',
            color: 'var(--text-tertiary)'
          }}>
            ESC
          </kbd>
        </div>

        {/* Command Results List */}
        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: 'var(--space-8)' }}>
          {filteredItems.length === 0 ? (
            <div style={{ padding: 'var(--space-32)', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '14px' }}>
              No commands found for "{query}"
            </div>
          ) : (
            filteredItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectTab(item.id);
                    onClose();
                  }}
                  style={{
                    width: '100%',
                    padding: 'var(--space-12) var(--space-16)',
                    borderRadius: 'var(--radius-input)',
                    border: 'none',
                    background: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 120ms ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(56, 189, 248, 0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary)'
                    }}>
                      <Icon size={18} />
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-primary)' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>

                  <span className="font-mono" style={{ fontSize: '11px', color: 'var(--text-tertiary)', background: 'rgba(255,255,255,0.04)', padding: '2px 8px', borderRadius: '4px' }}>
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>

        {/* Command Palette Footer */}
        <div style={{
          padding: 'var(--space-12) var(--space-20)',
          borderTop: '1px solid var(--border-subtle)',
          background: 'rgba(5, 7, 10, 0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '12px',
          color: 'var(--text-tertiary)'
        }}>
          <div>QIVANTA Raycast Engine</div>
          <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
          </div>
        </div>

      </div>
    </div>
  );
}
