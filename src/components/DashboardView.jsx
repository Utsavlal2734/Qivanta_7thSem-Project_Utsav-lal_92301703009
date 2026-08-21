import React from 'react';
import { Video, History, Settings, Sparkles, Activity, Clock, Award, ArrowUpRight, CheckCircle2, Zap } from 'lucide-react';

export default function DashboardView({ onNavigate, userProfile }) {
  const metrics = [
    { title: "Today's Sessions", value: "12", change: "+15%", icon: Video, color: "var(--primary)" },
    { title: "Words Recognized", value: "348", change: "+24%", icon: Sparkles, color: "var(--secondary)" },
    { title: "Average Accuracy", value: "98.4%", change: "+1.2%", icon: Award, color: "var(--success)" },
    { title: "Translation Time", value: "42m", change: "+8m", icon: Clock, color: "var(--warning)" }
  ];

  const recentActivity = [
    { id: 1, text: "Hello, I am Utsav. Good evening everyone.", time: "10 mins ago", accuracy: "99.1%", category: "Live Session" },
    { id: 2, text: "Thank you for joining the meeting today.", time: "1 hour ago", accuracy: "97.8%", category: "Meeting Overlay" },
    { id: 3, text: "Can you please help me with this task?", time: "3 hours ago", accuracy: "98.5%", category: "Practice Mode" }
  ];

  return (
    <div style={{ padding: 'var(--space-24) var(--space-32)', display: 'flex', flexDirection: 'column', gap: 'var(--space-32)' }} className="animate-fade-in">
      
      {/* Hero Section */}
      <div className="q-card" style={{
        padding: 'var(--space-32)',
        background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(30, 41, 59, 0.85) 100%)',
        border: '1px solid rgba(56, 189, 248, 0.2)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Glow accent in background */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
          pointerEvents: 'none'
        }} />

        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-8)' }}>
            <span className="badge badge-info">
              <Zap size={13} /> AI OS v5.0 Active
            </span>
          </div>

          <h2 style={{ fontSize: '32px', fontWeight: '700', letterSpacing: '-0.02em', marginBottom: 'var(--space-8)' }}>
            Good Evening, <span style={{ color: 'var(--primary)' }}>{userProfile.name}</span>
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '16px', maxWidth: '600px', marginBottom: 'var(--space-24)' }}>
            Ready to translate? Launch the high-precision MediaPipe computer vision terminal or inspect your past session analytics.
          </p>

          <div style={{ display: 'flex', gap: 'var(--space-16)', flexWrap: 'wrap' }}>
            <button onClick={() => onNavigate('translate')} className="q-btn q-btn-primary">
              <Video size={18} />
              Start Translation
            </button>
            <button onClick={() => onNavigate('history')} className="q-btn q-btn-ghost">
              <History size={18} />
              Open History
            </button>
            <button onClick={() => onNavigate('settings')} className="q-btn q-btn-ghost">
              <Settings size={18} />
              Settings
            </button>
          </div>
        </div>
      </div>

      {/* 4 Metric Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 'var(--space-16)' }}>
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div key={idx} className="q-card q-card-interactive" style={{ padding: 'var(--space-20)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-12)' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: '500' }}>{m.title}</span>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'rgba(255, 255, 255, 0.04)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: m.color
                }}>
                  <Icon size={18} />
                </div>
              </div>
              <div style={{ fontSize: '28px', fontWeight: '700', fontFamily: 'var(--font-mono)', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
                {m.value}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--success)', marginTop: '4px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <ArrowUpRight size={14} />
                <span>{m.change} from yesterday</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Activity Feed & Quick Actions Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--space-24)' }}>
        
        {/* Activity Feed */}
        <div className="q-card" style={{ padding: 'var(--space-24)' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-16)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600' }}>Recent Translations</h3>
            <button onClick={() => onNavigate('history')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '13px', cursor: 'pointer', fontWeight: '500' }}>
              View all
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
            {recentActivity.map((act) => (
              <div key={act.id} style={{
                padding: 'var(--space-12) var(--space-16)',
                borderRadius: 'var(--radius-input)',
                background: 'rgba(255, 255, 255, 0.02)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '4px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: 'var(--primary)', fontWeight: '600' }}>{act.category}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{act.time}</span>
                </div>
                <div style={{ fontSize: '14px', color: 'var(--text-primary)', fontWeight: '500' }}>
                  "{act.text}"
                </div>
                <div style={{ fontSize: '11px', color: 'var(--success)', fontWeight: '600' }}>
                  Accuracy: {act.accuracy}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="q-card" style={{ padding: 'var(--space-24)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: 'var(--space-16)' }}>Quick Actions</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-12)' }}>
              <button 
                onClick={() => onNavigate('translate')}
                className="q-card q-card-interactive"
                style={{
                  padding: 'var(--space-16)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-16)',
                  width: '100%',
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(56, 189, 248, 0.15)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Video size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>Launch Live Vision Terminal</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Webcam stream & hand landmark detection</div>
                </div>
              </button>

              <button 
                onClick={() => onNavigate('analytics')}
                className="q-card q-card-interactive"
                style={{
                  padding: 'var(--space-16)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-16)',
                  width: '100%',
                  textAlign: 'left',
                  cursor: 'pointer',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(139, 92, 246, 0.15)', color: 'var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Activity size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-primary)' }}>View Model Analytics</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-tertiary)' }}>Precision charts and latency logs</div>
                </div>
              </button>
            </div>
          </div>

          <div style={{ marginTop: 'var(--space-20)', padding: 'var(--space-12)', borderRadius: 'var(--radius-input)', background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.2)', display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
            <CheckCircle2 size={20} color="var(--success)" />
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              GPU Acceleration Enabled (WebGL 2.0 active)
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
