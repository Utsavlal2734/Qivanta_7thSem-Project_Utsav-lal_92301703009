import React, { useState } from 'react';
import { X, Minimize2, Volume2, Sparkles, Copy, Check } from 'lucide-react';
import { speechService } from '../services/speechService';

export default function CompanionOverlay({ onClose }) {
  const [currentGesture, setCurrentGesture] = useState('Hello 👋');
  const [sentence, setSentence] = useState("Hello, I am using QIVANTA AI Companion Window.");
  const [copied, setCopied] = useState(false);

  const handleSpeak = () => {
    speechService.speak(sentence);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(sentence);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="companion-wrapper animate-fade-in">
      
      {/* Header Bar */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(56,189,248,0.2), rgba(139,92,246,0.2))',
        padding: '10px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid var(--border-subtle)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={16} color="var(--primary)" />
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-primary)' }}>QIVANTA Companion</span>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        
        {/* Live Recognized Gesture Pill */}
        <div style={{
          background: 'rgba(56, 189, 248, 0.12)',
          border: '1px solid rgba(56, 189, 248, 0.3)',
          padding: '8px 12px',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span style={{ fontSize: '11px', color: 'var(--text-tertiary)', textTransform: 'uppercase' }}>Live Gesture</span>
          <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--primary)' }}>{currentGesture}</span>
        </div>

        {/* Output Text Box */}
        <div style={{
          background: 'rgba(5, 7, 10, 0.8)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '12px',
          padding: '12px',
          fontSize: '14px',
          lineHeight: '1.4',
          color: 'var(--text-primary)',
          minHeight: '60px'
        }}>
          {sentence}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
          <button onClick={handleCopy} className="q-btn q-btn-ghost q-btn-sm" style={{ height: '32px', fontSize: '12px' }}>
            {copied ? <Check size={13} color="var(--success)" /> : <Copy size={13} />} Copy
          </button>
          <button onClick={handleSpeak} className="q-btn q-btn-primary q-btn-sm" style={{ height: '32px', fontSize: '12px' }}>
            <Volume2 size={13} /> Speak
          </button>
        </div>

      </div>

    </div>
  );
}
