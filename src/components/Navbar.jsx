import React from 'react';
import { Camera, Layers, BookOpen, Award, FileText, PictureInPicture2, Sparkles, Volume2 } from 'lucide-react';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  isCompanionMode, 
  setIsCompanionMode,
  isCameraActive,
  handsDetectedCount,
  fps 
}) {
  const tabs = [
    { id: 'translator', label: 'Translator Portal', icon: Camera },
    { id: 'reverse', label: 'Reverse Sign', icon: Volume2 },
    { id: 'dictionary', label: 'Gesture Library', icon: BookOpen },
    { id: 'practice', label: 'Practice Studio', icon: Award },
    { id: 'history', label: 'Transcripts', icon: FileText }
  ];

  return (
    <header className="glass-panel" style={{ margin: '1rem', padding: '0.75rem 1.5rem', borderRadius: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--gradient-brand)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.4rem',
            boxShadow: '0 4px 15px rgba(99, 102, 241, 0.4)'
          }}>
            🤟
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h1 style={{ fontSize: '1.3rem', margin: 0 }} className="gradient-text">SignBridge AI</h1>
              <span className="badge badge-info">
                <Sparkles size={12} /> Real-Time CV
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>
              Independent Sign Language Translation Portal
            </p>
          </div>
        </div>

        {/* View Switcher Tabs */}
        <nav style={{ display: 'flex', gap: '0.5rem', background: 'rgba(15, 23, 42, 0.6)', padding: '0.3rem', borderRadius: '12px' }}>
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`glass-button ${isActive ? 'active' : ''}`}
                style={{ fontSize: '0.85rem', padding: '0.45rem 0.9rem' }}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </nav>

        {/* Status Indicators & Companion Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          
          {/* Live Metrics */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.8rem' }}>
            <span className={`badge ${isCameraActive ? 'badge-success' : 'badge-warning'}`}>
              <span className="dot-pulse" style={{ backgroundColor: isCameraActive ? '#10b981' : '#f59e0b' }}></span>
              {isCameraActive ? 'Cam Active' : 'Cam Standby'}
            </span>

            <span className="badge badge-info">
              {handsDetectedCount > 0 ? `✋ ${handsDetectedCount} Hand${handsDetectedCount > 1 ? 's' : ''}` : 'No Hands'}
            </span>

            <span style={{ color: 'var(--text-dim)', fontWeight: '600', fontFamily: 'monospace' }}>
              {fps} FPS
            </span>
          </div>

          {/* Companion Overlay Switch */}
          <button
            onClick={() => setIsCompanionMode(!isCompanionMode)}
            className="glass-button"
            style={{
              borderColor: isCompanionMode ? 'var(--accent-purple)' : 'var(--border-glass)',
              background: isCompanionMode ? 'rgba(168, 85, 247, 0.25)' : 'rgba(255,255,255,0.05)',
              color: isCompanionMode ? '#d8b4fe' : 'var(--text-main)',
              boxShadow: isCompanionMode ? '0 0 15px rgba(168, 85, 247, 0.4)' : 'none'
            }}
            title="Toggle Floating Companion Mode for Zoom / Google Meet screen sharing"
          >
            <PictureInPicture2 size={16} />
            {isCompanionMode ? 'Exit Companion' : 'Companion Window'}
          </button>

        </div>

      </div>
    </header>
  );
}
