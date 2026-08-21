import React from 'react';
import { User, Award, Zap, Star, ShieldCheck, Flame, Calendar, Activity } from 'lucide-react';

export default function ProfileView({ userProfile }) {
  const achievements = [
    { title: "First 100 Gestures", desc: "Recognized 100 sign gestures cleanly", icon: Award, date: "Aug 2026" },
    { title: "Master Communicator", desc: "7-day continuous translation streak", icon: Flame, date: "Aug 2026" },
    { title: "Precision Pioneer", desc: "Achieved 99%+ accuracy rating", icon: Zap, date: "Aug 2026" }
  ];

  return (
    <div style={{ padding: 'var(--space-24) var(--space-32)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }} className="animate-fade-in">
      
      {/* Header Profile Card */}
      <div className="q-card" style={{
        padding: 'var(--space-32)',
        background: 'linear-gradient(135deg, rgba(17, 24, 39, 0.95), rgba(30, 41, 59, 0.85))',
        border: '1px solid var(--border-subtle)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--space-24)',
        flexWrap: 'wrap'
      }}>
        {/* Large Avatar */}
        <div style={{
          width: '88px',
          height: '88px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '36px',
          fontWeight: '800',
          color: '#ffffff',
          boxShadow: '0 0 30px rgba(56, 189, 248, 0.3)'
        }}>
          U
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-12)' }}>
            <h2 style={{ fontSize: '26px', fontWeight: '700' }}>{userProfile.name}</h2>
            <span className="badge badge-success">Pro AI OS License</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
            Lead Developer & Researcher | Registered QIVANTA Enterprise User
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-16)', marginTop: 'var(--space-12)', fontSize: '12px', color: 'var(--text-tertiary)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Calendar size={14} /> Joined August 2026
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={14} color="var(--primary)" /> Verified Account
            </div>
          </div>
        </div>
      </div>

      {/* Achievements Section */}
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: 'var(--space-16)' }}>Badges & Achievements</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-16)' }}>
          {achievements.map((ach, i) => {
            const Icon = ach.icon;
            return (
              <div key={i} className="q-card" style={{ padding: 'var(--space-16)', display: 'flex', alignItems: 'center', gap: 'var(--space-16)' }}>
                <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: 'rgba(56, 189, 248, 0.12)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={22} />
                </div>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)' }}>{ach.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginTop: '2px' }}>{ach.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
