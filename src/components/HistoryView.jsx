import React, { useState } from 'react';
import { History, Search, Star, Trash2, ExternalLink, Calendar, Clock, Sparkles } from 'lucide-react';

export default function HistoryView({ onSelectSession }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all'); // all | saved

  const [historyItems, setHistoryItems] = useState([
    {
      id: 1,
      title: "Project Review Meeting",
      transcript: "Good evening everyone. The machine learning pipeline is ready for deployment.",
      date: "Yesterday",
      gesturesCount: 42,
      duration: "12m 45s",
      saved: true,
      category: "Meeting"
    },
    {
      id: 2,
      title: "Quick Introduction",
      transcript: "Hello, my name is Utsav. I am working on the QIVANTA AI sign language translation platform.",
      date: "2 days ago",
      gesturesCount: 18,
      duration: "4m 10s",
      saved: false,
      category: "Personal"
    },
    {
      id: 3,
      title: "Sign Practice Session - Alphabets A-Z",
      transcript: "A B C D E F G H I J K L M N O P Q R S T U V W X Y Z",
      date: "3 days ago",
      gesturesCount: 26,
      duration: "8m 30s",
      saved: true,
      category: "Practice"
    },
    {
      id: 4,
      title: "Emergency Assistance Phrases",
      transcript: "Can you please help me find the nearest medical center?",
      date: "Aug 4, 2026",
      gesturesCount: 15,
      duration: "3m 15s",
      saved: false,
      category: "Emergency"
    }
  ]);

  const toggleSave = (id) => {
    setHistoryItems(historyItems.map(item => 
      item.id === id ? { ...item, saved: !item.saved } : item
    ));
  };

  const deleteItem = (id) => {
    setHistoryItems(historyItems.filter(item => item.id !== id));
  };

  const filtered = historyItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(query.toLowerCase()) || 
                          item.transcript.toLowerCase().includes(query.toLowerCase());
    const matchesFilter = filter === 'all' || (filter === 'saved' && item.saved);
    return matchesSearch && matchesFilter;
  });

  return (
    <div style={{ padding: 'var(--space-24) var(--space-32)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }} className="animate-fade-in">
      
      {/* Top Header & Filter Controls */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-16)' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em' }}>Translation History</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
            Inspect past recorded sessions, gesture logs, and export transcripts.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          {/* Filter Pills */}
          <div style={{ display: 'flex', gap: '4px', background: 'rgba(255, 255, 255, 0.04)', padding: '4px', borderRadius: 'var(--radius-btn)' }}>
            <button
              onClick={() => setFilter('all')}
              className={`q-btn q-btn-sm ${filter === 'all' ? 'q-btn-primary' : 'q-btn-ghost'}`}
              style={{ height: '32px' }}
            >
              All Sessions
            </button>
            <button
              onClick={() => setFilter('saved')}
              className={`q-btn q-btn-sm ${filter === 'saved' ? 'q-btn-primary' : 'q-btn-ghost'}`}
              style={{ height: '32px' }}
            >
              Saved Only
            </button>
          </div>

          {/* Search Bar */}
          <div style={{ width: '240px' }}>
            <input
              type="text"
              placeholder="Search transcripts..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="q-input"
              style={{ height: '36px', fontSize: '13px' }}
            />
          </div>
        </div>
      </div>

      {/* Pinterest-Style Masonry Grid */}
      {filtered.length === 0 ? (
        /* Empty State with Lucide Icon Illustration */
        <div className="q-card" style={{ padding: 'var(--space-64) var(--space-32)', textAlign: 'center' }}>
          <div style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            background: 'rgba(56, 189, 248, 0.1)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--primary)',
            marginBottom: 'var(--space-16)'
          }}>
            <History size={32} />
          </div>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px' }}>No History Sessions Found</h3>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '14px', maxWidth: '360px', margin: '0 auto var(--space-20)' }}>
            Start your first real-time sign language translation session to record transcripts automatically.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 'var(--space-20)' }}>
          {filtered.map((item) => (
            <div key={item.id} className="q-card q-card-interactive" style={{ padding: 'var(--space-20)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-8)' }}>
                  <span className="badge badge-info">{item.category}</span>
                  <button onClick={() => toggleSave(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: item.saved ? 'var(--warning)' : 'var(--text-tertiary)' }}>
                    <Star size={18} fill={item.saved ? 'var(--warning)' : 'none'} />
                  </button>
                </div>

                <h4 style={{ fontSize: '16px', fontWeight: '600', marginBottom: 'var(--space-8)', color: 'var(--text-primary)' }}>
                  {item.title}
                </h4>

                <div style={{
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                  lineHeight: '1.5',
                  background: 'rgba(5, 7, 10, 0.6)',
                  padding: 'var(--space-12)',
                  borderRadius: 'var(--radius-input)',
                  marginBottom: 'var(--space-16)',
                  border: '1px solid var(--border-subtle)'
                }}>
                  "{item.transcript}"
                </div>
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-tertiary)', marginBottom: 'var(--space-12)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={13} /> {item.date}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} className="font-mono">
                    <Clock size={13} /> {item.duration}
                  </div>
                  <span className="font-mono">{item.gesturesCount} gestures</span>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-8)' }}>
                  <button onClick={() => onSelectSession(item)} className="q-btn q-btn-ghost q-btn-sm" style={{ flex: 1 }}>
                    <ExternalLink size={14} /> Open Transcript
                  </button>
                  <button onClick={() => deleteItem(item.id)} className="q-btn q-btn-danger q-btn-sm" style={{ width: '36px', padding: 0 }}>
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
