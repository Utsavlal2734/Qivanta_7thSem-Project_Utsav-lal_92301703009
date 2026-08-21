import React, { useState } from 'react';
import { Settings, Sliders, Volume2, Bell, Eye, Shield, Info, Check, Sparkles } from 'lucide-react';

export default function SettingsView() {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'appearance', label: 'Appearance', icon: Sliders },
    { id: 'speech', label: 'Speech & Audio', icon: Volume2 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'accessibility', label: 'Accessibility', icon: Eye },
    { id: 'privacy', label: 'Privacy & Data', icon: Shield },
    { id: 'about', label: 'About QIVANTA', icon: Info }
  ];

  return (
    <div style={{ padding: 'var(--space-24) var(--space-32)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }} className="animate-fade-in">
      
      <div>
        <h2 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em' }}>System Settings</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
          Configure computer vision models, TTS audio output, shortcuts, and privacy parameters.
        </p>
      </div>

      {/* Split Settings Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '220px 1fr', gap: 'var(--space-24)' }}>
        
        {/* Left Sub-Nav Tabs */}
        <div className="q-card" style={{ padding: 'var(--space-8)', display: 'flex', flexDirection: 'column', gap: '4px', height: 'fit-content' }}>
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                style={{
                  height: '38px',
                  width: '100%',
                  borderRadius: 'var(--radius-input)',
                  border: 'none',
                  background: isActive ? 'rgba(56, 189, 248, 0.12)' : 'transparent',
                  color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 var(--space-12)',
                  gap: 'var(--space-12)',
                  fontSize: '13px',
                  fontWeight: isActive ? '600' : '400',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <Icon size={16} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Settings Content Panel */}
        <div className="q-card" style={{ padding: 'var(--space-24)' }}>
          
          {activeTab === 'general' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>General Preferences</h3>
              
              <div>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Default Launch Tab</label>
                <select className="q-input" style={{ maxWidth: '320px' }}>
                  <option value="translate">Real-Time Translate Terminal</option>
                  <option value="dashboard">SaaS Dashboard Overview</option>
                  <option value="history">Translation History</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Webcam Input Device</label>
                <select className="q-input" style={{ maxWidth: '320px' }}>
                  <option>Integrated HD Webcam (1280x720)</option>
                  <option>Virtual Camera Driver</option>
                </select>
              </div>
            </div>
          )}

          {activeTab === 'appearance' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Appearance & Theme</h3>
              
              <div>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>Interface Theme</label>
                <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
                  <div style={{ padding: '16px 24px', borderRadius: '12px', background: '#05070A', border: '2px solid var(--primary)', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: 'var(--primary)' }}>
                    Deep Space Dark (Default)
                  </div>
                  <div style={{ padding: '16px 24px', borderRadius: '12px', background: '#0F172A', border: '1px solid var(--border-subtle)', cursor: 'pointer', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    Slate Navy
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'speech' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-20)' }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Speech Synthesis (TTS) & Audio</h3>
              
              <div>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'block', marginBottom: '6px' }}>Auto-Read Translated Sentences</label>
                <input type="checkbox" defaultChecked style={{ accentColor: 'var(--primary)', cursor: 'pointer' }} />
                <span style={{ fontSize: '13px', color: 'var(--text-primary)', marginLeft: '8px' }}>Automatically synthesize voice when sentence buffer completes</span>
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-16)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '20px', color: '#05070A' }}>
                  Q
                </div>
                <div>
                  <h3 style={{ fontSize: '18px', fontWeight: '700' }}>QIVANTA OS v5.0</h3>
                  <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }} className="font-mono">Build 2026.08.07</div>
                </div>
              </div>

              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                QIVANTA is a commercial-grade AI operating system built for real-time sign language recognition, hand landmark tracking, and platform-independent video call overlay capabilities.
              </p>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
