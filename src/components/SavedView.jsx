import React, { useState } from 'react';
import { Star, Play, Copy, Trash2, Sparkles, Volume2, FolderPlus } from 'lucide-react';
import { speechService } from '../services/speechService';

export default function SavedView() {
  const [savedPhrases, setSavedPhrases] = useState([
    { id: 1, gesture: "Hello 👋", translation: "Hello, good morning everyone!", category: "Greetings", date: "Aug 6, 2026" },
    { id: 2, gesture: "Thank You 🙏", translation: "Thank you very much for your assistance.", category: "Courtesy", date: "Aug 5, 2026" },
    { id: 3, gesture: "Help 🆘", translation: "Please help me, I need medical attention.", category: "Emergency", date: "Aug 4, 2026" },
    { id: 4, gesture: "I Love You 🤟", translation: "I love you and appreciate your support.", category: "Personal", date: "Aug 2, 2026" }
  ]);

  const handleSpeak = (text) => {
    speechService.speak(text);
  };

  const removeSaved = (id) => {
    setSavedPhrases(savedPhrases.filter(p => p.id !== id));
  };

  return (
    <div style={{ padding: 'var(--space-24) var(--space-32)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }} className="animate-fade-in">
      
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em' }}>Saved Favorites & Collections</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
            Frequently used phrases, quick shortcuts, and saved translation cards.
          </p>
        </div>

        <button className="q-btn q-btn-primary q-btn-sm">
          <FolderPlus size={15} /> Create Collection
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-20)' }}>
        {savedPhrases.map((item) => (
          <div key={item.id} className="q-card q-card-interactive" style={{ padding: 'var(--space-20)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-12)' }}>
                <span className="badge badge-info">{item.category}</span>
                <button onClick={() => removeSaved(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--warning)' }}>
                  <Star size={18} fill="var(--warning)" />
                </button>
              </div>

              <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary)', marginBottom: 'var(--space-8)' }}>
                {item.gesture}
              </div>

              <div style={{ fontSize: '14px', color: 'var(--text-primary)', lineHeight: '1.4', marginBottom: 'var(--space-16)' }}>
                "{item.translation}"
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)', paddingTop: 'var(--space-12)' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-tertiary)' }}>{item.date}</span>
              
              <div style={{ display: 'flex', gap: 'var(--space-8)' }}>
                <button onClick={() => handleSpeak(item.translation)} className="q-btn q-btn-ghost q-btn-sm" style={{ width: '32px', padding: 0 }} title="Speak Phrase">
                  <Volume2 size={14} color="var(--primary)" />
                </button>
                <button onClick={() => navigator.clipboard.writeText(item.translation)} className="q-btn q-btn-ghost q-btn-sm" style={{ width: '32px', padding: 0 }} title="Copy Phrase">
                  <Copy size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
