import React, { useState } from 'react';
import { Sparkles, Video, PictureInPicture2, ShieldCheck, ArrowRight, Check } from 'lucide-react';

export default function OnboardingModal({ isOpen, onClose }) {
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    {
      title: "Welcome to QIVANTA v5.0",
      desc: "QIVANTA is a commercial-grade AI operating system built for real-time sign language recognition, hand tracking, and speech synthesis.",
      icon: Sparkles
    },
    {
      title: "Live Computer Vision Terminal",
      desc: "Camera processing runs 100% locally in your browser using MediaPipe 3D hand landmark coordinates—zero latency and complete privacy.",
      icon: Video
    },
    {
      title: "Companion Floating Window",
      desc: "Keep QIVANTA running as a floating picture-in-picture window alongside Zoom, Google Meet, or Microsoft Teams calls.",
      icon: PictureInPicture2
    }
  ];

  const CurrentIcon = steps[step].icon;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(5, 7, 10, 0.85)',
      backdropFilter: 'blur(16px)',
      zIndex: 2000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 'var(--space-24)'
    }}>
      <div className="q-card animate-fade-in" style={{
        width: '100%',
        maxWidth: '480px',
        padding: 'var(--space-32)',
        textAlign: 'center',
        background: '#0D131D',
        border: '1px solid var(--border-subtle)'
      }}>
        
        <div style={{
          width: '64px',
          height: '64px',
          borderRadius: '20px',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          marginBottom: 'var(--space-20)',
          boxShadow: '0 0 25px rgba(56, 189, 248, 0.3)'
        }}>
          <CurrentIcon size={32} />
        </div>

        <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: 'var(--space-12)' }}>
          {steps[step].title}
        </h3>

        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.6', marginBottom: 'var(--space-24)' }}>
          {steps[step].desc}
        </p>

        {/* Step Indicator Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: 'var(--space-24)' }}>
          {steps.map((_, idx) => (
            <div key={idx} style={{
              width: idx === step ? '24px' : '8px',
              height: '8px',
              borderRadius: '4px',
              background: idx === step ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
              transition: 'all 200ms ease'
            }} />
          ))}
        </div>

        {/* Navigation Button */}
        <button
          onClick={() => {
            if (step < steps.length - 1) setStep(step + 1);
            else onClose();
          }}
          className="q-btn q-btn-primary"
          style={{ width: '100%' }}
        >
          {step < steps.length - 1 ? (
            <>Next Step <ArrowRight size={16} /></>
          ) : (
            <>Get Started with QIVANTA <Check size={16} /></>
          )}
        </button>

      </div>
    </div>
  );
}
