import React from 'react';
import { X, Keyboard } from 'lucide-react';

export default function ShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const shortcuts = [
    { key: 'Ctrl + K', desc: 'Open Command Palette' },
    { key: 'Space', desc: 'Add Space to Sentence Buffer' },
    { key: 'Backspace', desc: 'Delete last character / word' },
    { key: 'Shift + S', desc: 'Trigger Speech Synthesis (TTS)' },
    { key: 'Shift + C', desc: 'Clear Current Sentence' },
    { key: 'Ctrl + C', desc: 'Copy Sentence to Clipboard' },
    { key: 'Shift + P', desc: 'Toggle Picture-in-Picture / Companion Mode' },
    { key: '1 - 5', desc: 'Switch Navigation Tabs' },
    { key: '?', desc: 'Show Keyboard Shortcuts' }
  ];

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
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-24)'
    }} onClick={onClose}>
      
      <div 
        className="q-card animate-fade-in"
        style={{
          width: '100%',
          maxWidth: '520px',
          background: '#0D131D',
          border: '1px solid var(--border-subtle)',
          borderRadius: 'var(--radius-card)',
          padding: 'var(--space-24)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-20)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
            <Keyboard size={20} color="var(--primary)" />
            <h3 style={{ fontSize: '18px', fontWeight: '600', margin: 0 }}>Keyboard Shortcuts</h3>
          </div>
          <button onClick={onClose} className="q-btn q-btn-ghost q-btn-sm" style={{ width: '32px', padding: 0 }}>
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
          {shortcuts.map((sc, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: 'var(--space-8) var(--space-12)',
              borderRadius: 'var(--radius-input)',
              background: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid var(--border-subtle)'
            }}>
              <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{sc.desc}</span>
              <kbd className="font-mono" style={{
                background: 'rgba(56, 189, 248, 0.12)',
                color: 'var(--primary)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
                padding: '3px 8px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: '600'
              }}>
                {sc.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
