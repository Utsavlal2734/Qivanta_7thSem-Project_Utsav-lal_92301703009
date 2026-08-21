import React, { useState, useEffect } from 'react';
import { Award, Sparkles, CheckCircle2, RefreshCw, Flame, ArrowRight, Volume2, ShieldCheck, Trophy } from 'lucide-react';
import { GESTURE_CATALOG } from '../services/gestureClassifier';
import { speechService } from '../services/speechService';
import confetti from 'canvas-confetti';

export default function PracticeStudio({ currentDetectedGesture }) {
  const [selectedGestureIndex, setSelectedGestureIndex] = useState(0);
  const [trainingCount, setTrainingCount] = useState({}); // { gestureId: countCompleted }
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  const targetGesture = GESTURE_CATALOG[selectedGestureIndex];
  const completedCount = trainingCount[targetGesture.id] || 0;
  const targetReps = 30; // "train this 30 times"

  // Evaluate live gesture matching target
  useEffect(() => {
    if (!currentDetectedGesture || !currentDetectedGesture.gesture) return;

    const detectedName = currentDetectedGesture.gesture.toLowerCase();
    const targetName = targetGesture.name.toLowerCase();

    const isMatch = detectedName.includes(targetName) || 
                    (targetName === 'hello' && detectedName.includes('hello')) ||
                    (targetName === 'thumbs up' && detectedName.includes('thumbs up')) ||
                    (targetName === 'heart' && detectedName.includes('heart')) ||
                    (targetName === 'ok' && detectedName.includes('ok')) ||
                    (targetName === 'peace' && detectedName.includes('peace'));

    if (isMatch && currentDetectedGesture.confidence > 0.85 && !isSuccess && completedCount < targetReps) {
      setIsSuccess(true);
      
      // Update count & score
      const newCount = completedCount + 1;
      setTrainingCount(prev => ({ ...prev, [targetGesture.id]: newCount }));
      setScore(prev => prev + 100);
      setStreak(prev => prev + 1);

      // Trigger Confetti on milestone
      if (newCount === targetReps || newCount % 5 === 0) {
        try {
          confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
        } catch (e) {}
      }

      // Audio feedback
      speechService.speak(`Good! ${targetGesture.name} completed ${newCount} of 30`);

      setTimeout(() => {
        setIsSuccess(false);
      }, 1800);
    }
  }, [currentDetectedGesture, selectedGestureIndex]);

  const handleNextGesture = () => {
    setSelectedGestureIndex(prev => (prev + 1) % GESTURE_CATALOG.length);
    setIsSuccess(false);
  };

  const handlePrevGesture = () => {
    setSelectedGestureIndex(prev => (prev - 1 + GESTURE_CATALOG.length) % GESTURE_CATALOG.length);
    setIsSuccess(false);
  };

  const resetProgress = () => {
    setTrainingCount({});
    setScore(0);
    setStreak(0);
  };

  return (
    <div style={{ padding: 'var(--space-24) var(--space-32)', display: 'flex', flexDirection: 'column', gap: 'var(--space-24)' }} className="animate-fade-in">
      
      {/* Top Header & Training Metrics */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-16)' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '700', letterSpacing: '-0.02em' }}>Interactive 30-Gesture Practice Studio</h2>
            <span className="badge badge-info">30 Reps Trainer Mode</span>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
            Train each of the 30 standardized hand gestures 30 times with real-time MediaPipe computer vision feedback.
          </p>
        </div>

        {/* Gamified Metrics Badges */}
        <div style={{ display: 'flex', gap: 'var(--space-12)' }}>
          <div className="q-card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Trophy size={18} color="var(--warning)" />
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>Total Score</div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-primary)' }} className="font-mono">{score} pts</div>
            </div>
          </div>

          <div className="q-card" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Flame size={18} color="#f97316" />
            <div>
              <div style={{ fontSize: '10px', color: 'var(--text-tertiary)' }}>Streak</div>
              <div style={{ fontSize: '16px', fontWeight: '700', color: '#f97316' }} className="font-mono">{streak} 🔥</div>
            </div>
          </div>

          <button onClick={resetProgress} className="q-btn q-btn-ghost q-btn-sm" title="Reset All Training Progress">
            <RefreshCw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Target Gesture Training Card */}
      <div className="q-card" style={{
        padding: 'var(--space-32)',
        background: isSuccess 
          ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(56, 189, 248, 0.15) 100%)'
          : 'linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(30, 41, 59, 0.85) 100%)',
        border: isSuccess ? '2px solid var(--success)' : '1px solid var(--border-subtle)',
        boxShadow: isSuccess ? '0 0 40px rgba(34, 197, 94, 0.3)' : 'var(--shadow-card)',
        transition: 'all 300ms ease'
      }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-24)', alignItems: 'center' }}>
          
          {/* Gesture Detail Info */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)', marginBottom: 'var(--space-8)' }}>
              <span className="badge badge-info" style={{ fontSize: '12px' }}>
                Gesture #{targetGesture.id} of 30
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-tertiary)' }} className="font-mono">
                {completedCount} / {targetReps} Reps Completed
              </span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-16)', marginBottom: 'var(--space-12)' }}>
              <span style={{ fontSize: '48px' }}>{targetGesture.emoji}</span>
              <h3 style={{ fontSize: '32px', fontWeight: '800', color: 'var(--primary)' }}>
                {targetGesture.name}
              </h3>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.6', marginBottom: 'var(--space-20)' }}>
              {targetGesture.description}
            </p>

            {/* Repetition Progress Bar */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '6px', color: 'var(--text-secondary)' }}>
                <span>Target Progress (Goal: 30 Times)</span>
                <span className="font-mono" style={{ fontWeight: '700', color: 'var(--primary)' }}>
                  {Math.round((completedCount / targetReps) * 100)}%
                </span>
              </div>

              <div style={{ height: '10px', background: 'rgba(255,255,255,0.08)', borderRadius: '5px', overflow: 'hidden' }}>
                <div style={{
                  width: `${Math.min(100, (completedCount / targetReps) * 100)}%`,
                  height: '100%',
                  background: completedCount >= targetReps ? 'var(--success)' : 'linear-gradient(90deg, var(--primary), var(--secondary))',
                  transition: 'width 300ms ease'
                }} />
              </div>
            </div>
          </div>

          {/* Real-time Match Detector Box */}
          <div className="q-card" style={{ padding: 'var(--space-24)', textAlign: 'center', background: 'rgba(5, 7, 10, 0.7)' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 'var(--space-8)' }}>
              Live Camera Detection
            </div>

            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-primary)', marginBottom: 'var(--space-8)' }}>
              {currentDetectedGesture?.gesture || 'Waiting for webcam...'}
            </div>

            <div style={{ marginBottom: 'var(--space-16)' }}>
              <span className="badge badge-info font-mono">
                {Math.round((currentDetectedGesture?.confidence || 0) * 100)}% Confidence
              </span>
            </div>

            {isSuccess ? (
              <div style={{ color: 'var(--success)', fontWeight: '700', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <CheckCircle2 size={20} /> PERFECT MATCH! +100 PTS
              </div>
            ) : (
              <div style={{ color: 'var(--text-tertiary)', fontSize: '13px' }}>
                Perform "{targetGesture.name}" sign in front of camera
              </div>
            )}

            <div style={{ display: 'flex', gap: 'var(--space-12)', marginTop: 'var(--space-20)', justifyContent: 'center' }}>
              <button onClick={handlePrevGesture} className="q-btn q-btn-ghost q-btn-sm">
                Previous
              </button>
              <button onClick={handleNextGesture} className="q-btn q-btn-primary q-btn-sm">
                Next Gesture <ArrowRight size={14} />
              </button>
            </div>
          </div>

        </div>

      </div>

      {/* Grid of All 30 Catalog Gestures */}
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: 'var(--space-16)' }}>All 30 Gestures Catalog</h3>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 'var(--space-16)' }}>
          {GESTURE_CATALOG.map((g, idx) => {
            const count = trainingCount[g.id] || 0;
            const isSelected = selectedGestureIndex === idx;
            return (
              <div
                key={g.id}
                onClick={() => setSelectedGestureIndex(idx)}
                className="q-card q-card-interactive"
                style={{
                  padding: 'var(--space-16)',
                  cursor: 'pointer',
                  border: isSelected ? '2px solid var(--primary)' : '1px solid var(--border-subtle)',
                  background: isSelected ? 'rgba(56, 189, 248, 0.1)' : 'var(--card-bg)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-8)' }}>
                  <span style={{ fontSize: '24px' }}>{g.emoji}</span>
                  <span className="font-mono" style={{ fontSize: '11px', color: count >= 30 ? 'var(--success)' : 'var(--text-tertiary)', fontWeight: '600' }}>
                    {count}/30 Reps
                  </span>
                </div>

                <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-primary)', marginBottom: '4px' }}>
                  {g.name}
                </div>
                
                <div style={{ fontSize: '11px', color: 'var(--text-tertiary)', height: '32px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {g.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
