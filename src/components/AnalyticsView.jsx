import React from 'react';

export default function AnalyticsView() {
  const sessionLogs = [
    { date: "8/3/2026, 11:13:52 AM", status: "Active Session" },
    { date: "8/2/2026, 7:54:00 PM", status: "Active Session" },
    { date: "8/2/2026, 7:26:17 PM", status: "Active Session" },
    { date: "7/13/2026, 2:53:57 PM", status: "30019m 47s" },
    { date: "7/11/2026, 10:19:24 PM", status: "2429m 6s" },
    { date: "7/11/2026, 9:49:28 AM", status: "Active Session" },
    { date: "7/11/2026, 9:00:35 AM", status: "37m 58s" }
  ];

  const telemetryAssets = [
    { id: 1, src: "/thumb1.jpg", alt: "Cyber Fist Wireframe" },
    { id: 2, src: "/thumb2.jpg", alt: "Hand Landmark Mesh" },
    { id: 3, src: "/hand_skeleton_3d.jpg", alt: "3D Skeleton Wireframe" },
    { id: 4, src: "/qivanta_logo.png", alt: "Qivanta Logo Asset" }
  ];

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
            [ TELEMETRY & PERSISTENCE ENGINE ]
          </span>
        </div>

        <h1 style={{ fontSize: '36px', fontWeight: '800', letterSpacing: '-0.02em', color: '#FFFFFF', marginBottom: '8px' }}>
          TRANSLATION & SESSION ANALYTICS
        </h1>

        <p style={{ fontSize: '15px', color: '#94A3B8' }}>
          Visual performance statistics and recorded database sessions.
        </p>
      </div>

      {/* Main 2-Column Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 1.3fr', gap: '28px', alignItems: 'start' }}>
        
        {/* LEFT COLUMN */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* Card 1: User Analytics Profile */}
          <div className="q-card" style={{
            padding: '36px 28px',
            background: '#090B14',
            borderRadius: '18px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            {/* Square Pink/Coral Avatar Badge */}
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '18px',
              background: 'linear-gradient(135deg, #EC4899 0%, #F43F5E 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              fontWeight: '900',
              color: '#FFF',
              boxShadow: '0 8px 24px rgba(244, 63, 94, 0.35)',
              marginBottom: '16px'
            }}>
              UT
            </div>

            <div style={{ fontSize: '22px', fontWeight: '800', color: '#FFFFFF', marginBottom: '4px' }}>
              Utsav Lal
            </div>

            <div style={{ fontSize: '13px', color: '#94A3B8', fontFamily: 'var(--font-mono)', marginBottom: '28px' }}>
              utsav_lal@gmail.com
            </div>

            {/* Bottom 2 Stats Indicators */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', width: '100%', gap: '16px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '20px' }}>
              <div>
                <div style={{ fontSize: '32px', fontWeight: '900', color: '#22C55E', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                  9
                </div>
                <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                  TOTAL SESSIONS
                </div>
              </div>

              <div>
                <div style={{ fontSize: '32px', fontWeight: '900', color: '#22D3EE', fontFamily: 'var(--font-mono)', marginBottom: '4px' }}>
                  57
                </div>
                <div style={{ fontSize: '10px', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: '700', letterSpacing: '0.08em' }}>
                  GESTURES READ
                </div>
              </div>
            </div>

          </div>

          {/* Card 2: TELEMETRY ASSET LIBRARIES */}
          <div className="q-card" style={{ padding: '24px', background: '#090B14', borderRadius: '18px' }}>
            <div style={{ fontSize: '12px', color: '#38BDF8', fontFamily: 'var(--font-mono)', fontWeight: '600', letterSpacing: '0.08em', marginBottom: '16px' }}>
              [ TELEMETRY ASSET LIBRARIES ]
            </div>

            {/* 4 Horizontal Cyber Hand Thumbnails */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
              {telemetryAssets.map(asset => (
                <div key={asset.id} style={{
                  aspectRatio: '1 / 1',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  background: '#04050A'
                }}>
                  <img
                    src={asset.src}
                    alt={asset.alt}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: SESSION LOG HISTORY */}
        <div className="q-card" style={{ padding: '28px', background: '#090B14', borderRadius: '18px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '800', color: '#38BDF8', letterSpacing: '0.05em', marginBottom: '20px', textTransform: 'uppercase' }}>
            SESSION LOG HISTORY
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {sessionLogs.map((log, idx) => (
              <div key={idx} style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                borderRadius: '12px',
                background: '#04050A',
                border: '1px solid rgba(255, 255, 255, 0.06)'
              }}>
                <span style={{ fontSize: '14px', fontWeight: '600', color: '#FF6B6B', fontFamily: 'var(--font-mono)' }}>
                  {log.date}
                </span>

                <span style={{ fontSize: '12px', color: '#64748B', fontFamily: 'var(--font-mono)', fontWeight: '500' }}>
                  {log.status}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
