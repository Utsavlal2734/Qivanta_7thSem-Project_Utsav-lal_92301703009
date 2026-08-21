import React from 'react';
import { ArrowRight, Sparkles, Play, BookOpen, Video, ShieldAlert, GraduationCap } from 'lucide-react';

export default function HomeView({ onNavigate }) {
  const stats = [
    { value: "107", label: "SUPPORTED GESTURES" },
    { value: "<45ms", label: "AVG FRAME LATENCY" },
    { value: "9", label: "SESSIONS LOGGED" },
    { value: "98.4%", label: "MODEL ACCURACY" }
  ];

  const features = [
    {
      title: "Breaking Everyday Communication Barriers",
      subtitle: "Accessibility for 70M+ Deaf Individuals",
      description: "Deaf individuals face daily isolation in doctor consultations, job interviews, and public services. Qivanta bridges this gap by translating sign gestures into instant text and speech without human interpreters.",
      image: "/deaf_barrier.jpg",
      badge: "Real-World Impact",
      badgeColor: "#EF4444"
    },
    {
      title: "Google Meet & Zoom Screen Translation",
      subtitle: "Seamless Virtual Meeting Captions",
      description: "Integrate Qivanta with virtual video calls on Google Meet or Zoom. Sign language spoken on camera is processed live on-device and displayed as synchronized subtitles for meeting attendees.",
      image: "/meet_translation.jpg",
      badge: "Video Call AI",
      badgeColor: "#38BDF8"
    },
    {
      title: "Empowering Inclusive Education",
      subtitle: "Accessibility in Classrooms & Universities",
      description: "Deaf students can now actively participate in university lectures and group discussions. The interactive practice studio empowers students to master signs with instant 3D feedback.",
      image: "/deaf_classroom.jpg",
      badge: "Education First",
      badgeColor: "#22C55E"
    }
  ];

  return (
    <div style={{
      maxWidth: '1320px',
      margin: '0 auto',
      padding: '40px 48px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '44px'
    }} className="animate-fade-in">
      
      {/* Top Header Title & Bracket Subtitle */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{ width: '3px', height: '16px', background: '#A855F7' }} />
          <span style={{ fontSize: '13px', color: '#38BDF8', fontFamily: 'var(--font-mono)', fontWeight: '600', letterSpacing: '0.08em' }}>
            [ CORE PLATFORM OVERVIEW ]
          </span>
        </div>

        <h1 style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: '8px' }}>
          WORKSPACE DASHBOARD
        </h1>

        <p style={{ fontSize: '15px', color: '#94A3B8' }}>
          Qivanta Sign Language Translation System overview and core platform features.
        </p>
      </div>

      {/* Main Hero Card */}
      <div className="q-card" style={{
        padding: '40px',
        background: '#090B14',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        borderRadius: '20px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', alignItems: 'center' }}>
          
          {/* Left Hero Text Content */}
          <div>
            {/* System Status Pill */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '6px', background: '#221132', border: '1px solid #4C1D70', marginBottom: '24px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C084FC', boxShadow: '0 0 8px #C084FC' }} />
              <span style={{ fontSize: '11px', color: '#E9D5FF', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                SYS_EDGE_V2.0 ACTIVE
              </span>
            </div>

            {/* Giant Cyan Neon Heading */}
            <h2 style={{
              fontSize: '48px',
              fontWeight: '900',
              lineHeight: '1.05',
              letterSpacing: '-0.02em',
              marginBottom: '20px',
              background: 'linear-gradient(135deg, #FFFFFF 0%, #22D3EE 60%, #38BDF8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              REAL-TIME<br />TRANSLATION
            </h2>

            {/* Description */}
            <p style={{ fontSize: '15px', color: '#94A3B8', lineHeight: '1.6', maxWidth: '540px', marginBottom: '32px' }}>
              Qivanta uses computer vision edge tracking models to parse hand movements and translate signs into phrases and instant speech. Ready for investor presentation.
            </p>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <button onClick={() => onNavigate('translate')} className="q-btn-coral">
                START LIVE TRANSLATOR
              </button>
              <button onClick={() => onNavigate('dictionary')} className="q-btn-outline">
                LEARN GESTURES
              </button>
            </div>
          </div>

          {/* Right Hero Graphic: 3D Neon Hand Skeleton */}
          <div style={{
            position: 'relative',
            width: '100%',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <img
              src="/hand_skeleton_3d.jpg"
              alt="3D Hand Skeleton Wireframe"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                objectFit: 'cover'
              }}
            />
          </div>

        </div>
      </div>

      {/* Bottom 4 Performance Stats Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
        {stats.map((s, idx) => (
          <div key={idx} className="q-card" style={{
            padding: '28px 24px',
            background: '#090B14',
            borderRadius: '16px',
            borderTop: '2px solid #8B5CF6',
            borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
            borderRight: '1px solid rgba(255, 255, 255, 0.08)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
          }}>
            <div style={{
              fontSize: '36px',
              fontWeight: '900',
              color: '#22D3EE',
              fontFamily: 'var(--font-mono)',
              letterSpacing: '-0.02em',
              marginBottom: '8px'
            }}>
              {s.value}
            </div>

            <div style={{
              fontSize: '11px',
              color: '#64748B',
              fontFamily: 'var(--font-mono)',
              fontWeight: '600',
              letterSpacing: '0.08em'
            }}>
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* NEW SECTION: Real-World Visual Use Cases & Impact */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
            <div style={{ width: '3px', height: '14px', background: '#FF6B6B' }} />
            <span style={{ fontSize: '12px', color: '#FF6B6B', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
              [ REAL-WORLD IMPACT & USE CASES ]
            </span>
          </div>
          <h2 style={{ fontSize: '28px', fontWeight: '800', color: '#FFFFFF' }}>
            SOLVING ACCESSIBILITY FOR EVERYDAY LIFE
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '28px' }}>
          {features.map((feat, idx) => (
            <div key={idx} className="q-card q-card-interactive" style={{
              background: '#090B14',
              borderRadius: '20px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column'
            }}>
              {/* Image Banner */}
              <div style={{ position: 'relative', width: '100%', height: '200px', overflow: 'hidden' }}>
                <img
                  src={feat.image}
                  alt={feat.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute',
                  top: '14px',
                  left: '14px',
                  background: 'rgba(4, 5, 10, 0.85)',
                  backdropFilter: 'blur(10px)',
                  color: feat.badgeColor,
                  border: `1px solid ${feat.badgeColor}`,
                  padding: '4px 12px',
                  borderRadius: '999px',
                  fontSize: '11px',
                  fontWeight: '700',
                  fontFamily: 'var(--font-mono)'
                }}>
                  {feat.badge}
                </span>
              </div>

              {/* Card Content */}
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: '700', fontFamily: 'var(--font-mono)' }}>
                  {feat.subtitle}
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: '800', color: '#FFF', lineHeight: '1.3' }}>
                  {feat.title}
                </h3>
                <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: '1.6' }}>
                  {feat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
