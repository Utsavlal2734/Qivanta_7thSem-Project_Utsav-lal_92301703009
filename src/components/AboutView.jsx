import React from 'react';
import { Cpu, ShieldCheck, Zap, Layers, Sparkles, Database } from 'lucide-react';

export default function AboutView() {
  return (
    <div style={{
      maxWidth: '1320px',
      margin: '0 auto',
      padding: '40px 48px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '36px'
    }} className="animate-fade-in">
      
      {/* Top Header Title & Bracket Subtitle */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
          <div style={{ width: '3px', height: '16px', background: '#A855F7' }} />
          <span style={{ fontSize: '13px', color: '#38BDF8', fontFamily: 'var(--font-mono)', fontWeight: '600', letterSpacing: '0.08em' }}>
            [ PROJECT SUMMARY, ARCHITECTURE & DATASETS ]
          </span>
        </div>

        <h1 style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: '8px' }}>
          ABOUT QIVANTA
        </h1>

        <p style={{ fontSize: '15px', color: '#94A3B8' }}>
          Project briefing, dataset sources, Edge AI architecture diagrams, name etymology, and technical credentials.
        </p>
      </div>

      {/* NEW INFOGRAPHIC 1: WHAT IS EDGE AI? */}
      <div className="q-card" style={{
        background: '#090B14',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid rgba(56, 189, 248, 0.25)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)'
      }}>
        <div style={{ padding: '24px 32px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Cpu size={20} color="#22D3EE" />
            <span style={{ fontSize: '14px', color: '#22D3EE', fontFamily: 'var(--font-mono)', fontWeight: '800', letterSpacing: '0.08em' }}>
              [ SYSTEM ARCHITECTURE ] WHAT IS EDGE AI?
            </span>
          </div>
          <span className="badge badge-success font-mono">100% On-Device Processing</span>
        </div>

        <div style={{ padding: '24px', background: '#FFFFFF', display: 'flex', justifyContent: 'center' }}>
          <img
            src="/edge_ai_infographic.png"
            alt="What is Edge AI? Cloud vs Edge Comparison Diagram"
            style={{ width: '100%', maxWidth: '1100px', height: 'auto', borderRadius: '12px', display: 'block' }}
          />
        </div>
      </div>

      {/* NEW INFOGRAPHIC 2: TECHNICAL HIGHLIGHTS DIAGRAM */}
      <div className="q-card" style={{
        background: '#090B14',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid rgba(168, 85, 247, 0.25)',
        boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)'
      }}>
        <div style={{ padding: '24px 32px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Layers size={20} color="#A855F7" />
            <span style={{ fontSize: '14px', color: '#A855F7', fontFamily: 'var(--font-mono)', fontWeight: '800', letterSpacing: '0.08em' }}>
              [ DEEP LEARNING PIPELINE ] TECHNICAL HIGHLIGHTS
            </span>
          </div>
          <span className="badge badge-info font-mono">MediaPipe + MLP + Normalization</span>
        </div>

        <div style={{ padding: '24px', background: '#05070A', display: 'flex', justifyContent: 'center' }}>
          <img
            src="/technical_highlights_infographic.jpg"
            alt="Technical Highlights Pipeline Infographic"
            style={{ width: '100%', maxWidth: '1100px', height: 'auto', borderRadius: '12px', display: 'block', border: '1px solid rgba(255, 255, 255, 0.1)' }}
          />
        </div>
      </div>

      {/* Main 2-Column Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: '28px', alignItems: 'start' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Card 1: PROJECT BRIEFING with Image Banner */}
          <div className="q-card" style={{ background: '#090B14', borderRadius: '18px', overflow: 'hidden' }}>
            <div style={{ position: 'relative', width: '100%', height: '220px', overflow: 'hidden' }}>
              <img
                src="/deaf_barrier.jpg"
                alt="Deaf Communication Barrier"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(to top, #090B14 0%, transparent 60%)'
              }} />
              <span style={{
                position: 'absolute',
                top: '16px',
                left: '16px',
                background: 'rgba(4, 5, 10, 0.85)',
                backdropFilter: 'blur(10px)',
                color: '#EF4444',
                border: '1px solid #EF4444',
                padding: '4px 12px',
                borderRadius: '999px',
                fontSize: '11px',
                fontWeight: '700',
                fontFamily: 'var(--font-mono)'
              }}>
                Accessibility Mission
              </span>
            </div>

            <div style={{ padding: '32px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#38BDF8', letterSpacing: '0.05em', marginBottom: '16px', textTransform: 'uppercase' }}>
                PROJECT BRIEFING
              </h2>

              <p style={{ fontSize: '15px', color: '#CBD5E1', lineHeight: '1.75' }}>
                <strong>Qivanta</strong> is a client-side sign language accessibility platform designed to enable real-time communication for the deaf and hard-of-hearing community. The platform captures Sign Language gesture vectors via webcams and processes them entirely on the user's local device, eliminating high-latency network lookups and expensive server-side GPU dependency.
              </p>
            </div>
          </div>

          {/* Card 2: MODEL TRAINING & DATASET SOURCES */}
          <div className="q-card" style={{ padding: '32px', background: '#090B14', borderRadius: '18px', borderLeft: '3px solid #22D3EE' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Database size={20} color="#22D3EE" />
                <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#22D3EE', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                  MODEL TRAINING & DATASET SOURCES
                </h2>
              </div>
              <span className="badge badge-info font-mono">15,000+ SAMPLES</span>
            </div>

            <p style={{ fontSize: '14px', color: '#CBD5E1', lineHeight: '1.7', marginBottom: '20px' }}>
              Qivanta utilizes a multi-stage machine learning architecture trained on two complementary dataset tiers:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ background: '#04050A', padding: '18px 20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ fontSize: '15px', fontWeight: '800', color: '#38BDF8', marginBottom: '8px' }}>
                  1. Base Hand Tracking & 3D Landmark Dataset
                </div>
                <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: '1.65' }}>
                  Trained on <strong>Google MediaPipe's Hand Landmark Dataset</strong> containing <strong>~30,000 real-world annotated hand images</strong> across diverse indoor/outdoor lighting conditions, varied skin tones, angles, and background environments.
                </p>
              </div>

              <div style={{ background: '#04050A', padding: '18px 20px', borderRadius: '12px', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ fontSize: '15px', fontWeight: '800', color: '#A855F7', marginBottom: '8px' }}>
                  2. 31-Gesture Classification Vector Dataset
                </div>
                <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: '1.65' }}>
                  Trained on a <strong>Custom-Curated 3D Landmark Vector Dataset</strong> comprising <strong>15,000+ normalized 21-point coordinate frames</strong> ($x, y, z$) recorded across 31 standardized ISL & ASL gesture categories with wrist-centering and palm-scale normalization.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: MEANING OF QIVANTA */}
          <div className="q-card" style={{ padding: '32px', background: '#090B14', borderRadius: '18px' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '800', color: '#FF6B6B', letterSpacing: '0.05em', marginBottom: '12px', textTransform: 'uppercase' }}>
              MEANING OF QIVANTA
            </h2>

            <h3 style={{ fontSize: '16px', fontWeight: '700', color: '#FFFFFF', marginBottom: '16px' }}>
              Qivanta — Gesture-to-Text Converter
            </h3>

            <p style={{ fontSize: '14px', color: '#94A3B8', lineHeight: '1.7', marginBottom: '16px' }}>
              The name <strong>Qivanta</strong> represents the synthesis of vital expression and computational depth:
            </p>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingLeft: '16px', color: '#CBD5E1', fontSize: '14px', lineHeight: '1.75' }}>
              <li>
                <strong style={{ color: '#FFF' }}>QI:</strong> Refers to the universal life force, energy, and flow. In our system, it represents the dynamic movement and active kinetic energy of sign language gestures.
              </li>
              <li>
                <strong style={{ color: '#FFF' }}>Vanta:</strong> Inspired by Sanskrit <em>Vanta</em> (to share or possess) and the physics concept of <em>Vantablack</em> (representing absolute depth and complete absorption). It denotes the platform's ability to absorb the spatial coordinate vectors of sign language and map them onto deep multi-dimensional mathematical weights.
              </li>
            </ul>

            <div style={{ marginTop: '20px', paddingTop: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', fontSize: '14px', color: '#94A3B8', lineHeight: '1.7' }}>
              Together, <strong>Qivanta</strong> signifies <strong style={{ color: '#22D3EE' }}>"Empowered Expressions Made Visible"</strong>—bringing silent gestures into active digital conversation.
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Card 1: DEVELOPER CREDENTIALS CARD */}
          <div className="q-card" style={{
            padding: '36px 28px',
            background: '#090B14',
            borderRadius: '18px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px'
          }}>
            {/* Square Avatar Badge */}
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #22D3EE 0%, #2563EB 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              fontWeight: '900',
              color: '#FFF',
              boxShadow: '0 8px 24px rgba(34, 211, 238, 0.35)'
            }}>
              UL
            </div>

            <div>
              <div style={{ fontSize: '20px', fontWeight: '800', color: '#FFFFFF', marginBottom: '6px' }}>
                Utsav Lal
              </div>

              {/* Role Badge */}
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '4px 12px', borderRadius: '6px', background: '#0F291E', border: '1px solid #166534', marginBottom: '8px' }}>
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22C55E' }} />
                <span style={{ fontSize: '11px', color: '#22C55E', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                  LEAD DEVELOPER
                </span>
              </div>

              <div style={{ fontSize: '12px', color: '#38BDF8', fontWeight: '600', marginTop: '4px' }}>
                Academic Supervisor: Prof. Sweta Khatana
              </div>
            </div>

            {/* Monospace Footer Tags */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '8px', fontSize: '11px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
              <div>[ CREDITS: UTSAV LAL ]</div>
              <div>[ VER_3.3_DEPLOYED ]</div>
            </div>
          </div>

          {/* Card 2: Inclusive Education Image Banner */}
          <div className="q-card" style={{ background: '#090B14', borderRadius: '18px', overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '180px', overflow: 'hidden' }}>
              <img
                src="/deaf_classroom.jpg"
                alt="Deaf Education in Classroom"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ padding: '20px' }}>
              <div style={{ fontSize: '11px', color: '#22C55E', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em', marginBottom: '6px' }}>
                INCLUSIVE EDUCATION
              </div>
              <p style={{ fontSize: '13px', color: '#94A3B8', lineHeight: '1.6' }}>
                Empowering deaf students in university lectures with real-time browser-based computer vision translation.
              </p>
            </div>
          </div>

          {/* Card 3: TECHNICAL HIGHLIGHTS LIST */}
          <div className="q-card" style={{
            padding: '28px',
            background: '#090B14',
            borderRadius: '18px',
            borderTop: '2px solid #8B5CF6'
          }}>
            <h2 style={{ fontSize: '15px', fontWeight: '800', color: '#A855F7', letterSpacing: '0.08em', marginBottom: '18px', textTransform: 'uppercase' }}>
              TECHNICAL HIGHLIGHTS
            </h2>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingLeft: '16px', color: '#94A3B8', fontSize: '13px', lineHeight: '1.6' }}>
              <li>
                <strong style={{ color: '#FFF' }}>MediaPipe Hands:</strong> Tracks 21 coordinates per hand at up to 60fps.
              </li>
              <li>
                <strong style={{ color: '#FFF' }}>Multi-Layer Perceptron (MLP):</strong> Custom browser-compiled forward pass executing a multi-layer deep classifier in vanilla JavaScript.
              </li>
              <li>
                <strong style={{ color: '#FFF' }}>Coordinate Normalization:</strong> Landmark scaling and wrist-centering equations to enforce hand-size and distance invariance.
              </li>
              <li>
                <strong style={{ color: '#FFF' }}>Telemetry Scanline Overlay:</strong> Futuristic cyberpunk digital head-up-display.
              </li>
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
