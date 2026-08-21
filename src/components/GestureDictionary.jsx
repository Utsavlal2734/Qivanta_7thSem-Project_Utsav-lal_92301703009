import React, { useState } from 'react';
import { BookOpen, Search, Sparkles, Volume2, ShieldCheck, Filter, Award } from 'lucide-react';
import { GESTURE_CATALOG } from '../services/gestureClassifier';
import { speechService } from '../services/speechService';
import PracticeStudio from './PracticeStudio';

export default function GestureDictionary({ currentDetectedGesture }) {
  const [query, setQuery] = useState('');
  const [activeSubTab, setActiveSubTab] = useState('catalog'); // 'catalog' | 'practice'

  const handleSpeak = (name, desc) => {
    speechService.speak(`${name}. ${desc}`);
  };

  const filtered = GESTURE_CATALOG.filter(g => 
    g.name.toLowerCase().includes(query.toLowerCase()) ||
    g.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={{
      maxWidth: '1320px',
      margin: '0 auto',
      padding: '40px 48px 80px',
      display: 'flex',
      flexDirection: 'column',
      gap: '36px'
    }} className="animate-fade-in">
      
      {/* Visual Header Hero Card */}
      <div className="q-card" style={{
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        background: '#090B14',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        alignItems: 'center'
      }}>
        <div style={{ padding: '36px 40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <span className="badge badge-info font-mono">30 Signs Active</span>
            <span style={{ fontSize: '12px', color: '#A855F7', fontFamily: 'var(--font-mono)', fontWeight: '700' }}>[ REAL-TIME FEEDBACK ENGINE ]</span>
          </div>
          <h1 style={{ fontSize: '36px', fontWeight: '900', color: '#FFF', letterSpacing: '-0.02em', marginBottom: '12px' }}>
            SIGN LANGUAGE DICTIONARY
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '15px', lineHeight: '1.6', maxWidth: '560px', marginBottom: '24px' }}>
            Explore standardized 3D vector specifications for all 30 hand gestures or train in the 30-repetition Interactive Practice Studio.
          </p>

          {/* Sub-Tab Navigation Pills */}
          <div style={{ display: 'inline-flex', gap: '8px', background: '#04050A', padding: '6px', borderRadius: '999px', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
            <button
              onClick={() => setActiveSubTab('catalog')}
              style={{
                height: '38px',
                padding: '0 22px',
                fontSize: '12px',
                borderRadius: '999px',
                border: activeSubTab === 'catalog' ? '1px solid #22D3EE' : '1px solid transparent',
                background: activeSubTab === 'catalog' ? '#1A0C22' : 'transparent',
                color: activeSubTab === 'catalog' ? '#22D3EE' : '#94A3B8',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <BookOpen size={15} /> Signs Catalog
            </button>
            <button
              onClick={() => setActiveSubTab('practice')}
              style={{
                height: '38px',
                padding: '0 22px',
                fontSize: '12px',
                borderRadius: '999px',
                border: activeSubTab === 'practice' ? '1px solid #22D3EE' : '1px solid transparent',
                background: activeSubTab === 'practice' ? '#1A0C22' : 'transparent',
                color: activeSubTab === 'practice' ? '#22D3EE' : '#94A3B8',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <Award size={15} /> Practice Studio (30 Reps)
            </button>
          </div>
        </div>

        {/* Right Header Image */}
        <div style={{ height: '100%', minHeight: '260px', overflow: 'hidden' }}>
          <img
            src="/sign_hands.jpg"
            alt="Sign Language Gestures"
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      </div>

      {activeSubTab === 'practice' ? (
        <PracticeStudio currentDetectedGesture={currentDetectedGesture} />
      ) : (
        <>
          {/* Search Bar with Generous Spacing */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ width: '100%', maxWidth: '420px', position: 'relative' }}>
              <input
                type="text"
                placeholder="Search 30 gestures (e.g. Hello, Namaste, OK)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="q-input"
                style={{ paddingLeft: '44px' }}
              />
              <Search size={18} color="#64748B" style={{ position: 'absolute', left: '16px', top: '14px' }} />
            </div>
            
            <div style={{ fontSize: '13px', color: '#64748B', fontFamily: 'var(--font-mono)' }}>
              Showing {filtered.length} of {GESTURE_CATALOG.length} Recognized Signs
            </div>
          </div>

          {/* 30 Gestures Catalog Grid with Spaced Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '28px' }}>
            {filtered.map((g) => (
              <div key={g.id} className="q-card q-card-interactive" style={{ padding: '28px', background: '#090B14', borderRadius: '18px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <span className="badge badge-info font-mono">Sign #{g.id}</span>
                    <button onClick={() => handleSpeak(g.name, g.description)} className="q-btn-outline" style={{ height: '34px', width: '34px', padding: 0, borderRadius: '50%', justifyContent: 'center' }} title="Listen Description">
                      <Volume2 size={15} color="#38BDF8" />
                    </button>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
                    <span style={{ fontSize: '38px' }}>{g.emoji}</span>
                    <h3 style={{ fontSize: '24px', fontWeight: '800', color: '#38BDF8', letterSpacing: '-0.01em' }}>
                      {g.name}
                    </h3>
                  </div>

                  <p style={{
                    fontSize: '13px',
                    color: '#CBD5E1',
                    lineHeight: '1.7',
                    background: '#04050A',
                    padding: '16px 18px',
                    borderRadius: '12px',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                  }}>
                    {g.description}
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginTop: '24px',
                  paddingTop: '16px',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  fontSize: '12px',
                  color: '#64748B',
                  fontFamily: 'var(--font-mono)'
                }}>
                  <span>21-Point Landmark Vector Rule</span>
                  <span style={{ color: '#22C55E', fontWeight: '700' }}>✓ Active</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

    </div>
  );
}
