'use client';

import { useState, useEffect } from 'react';

export default function CalmMind() {
  const [active, setActive] = useState('box');
  const [phase, setPhase] = useState('inhale');

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase(p => (p === 'inhale' ? 'hold' : p === 'hold' ? 'exhale' : 'inhale'));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const colors = { inhale: '#10b981', hold: '#f59e0b', exhale: '#ef4444' };
  const currentColor = colors[phase as keyof typeof colors] || '#10b981';

  return (
    <main style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
      <h1>Calm Mind / العقل الهادئ</h1>
      <p style={{ color: '#64748b' }}>Relaxation and grounding tools</p>

      <div style={{ display: 'flex', gap: 8, marginTop: 24 }}>
        {['box', 'grounding', 'cbt'].map(t => (
          <button
            key={t}
            onClick={() => setActive(t)}
            style={{
              padding: '10px 20px',
              border: active === t ? '2px solid #2563eb' : '1px solid #e2e8f0',
              background: active === t ? '#2563eb' : '#fff',
              color: active === t ? '#fff' : '#475569',
              borderRadius: 8,
              cursor: 'pointer'
            }}
          >
            {t === 'box' ? 'Box Breathing' : t === 'grounding' ? 'Grounding' : 'CBT'}
          </button>
        ))}
      </div>

      {active === 'box' && (
        <div style={{ marginTop: 24 }}>
          <h2 style={{ color: '#1e3a8a' }}>Box Breathing (4-4-4-4)</h2>
          <div style={{ width: 100, height: 100, margin: '24px auto', borderRadius: '50%', background: currentColor }}>
            <p style={{ color: '#fff', margin: 0, textAlign: 'center', fontSize: 14, fontWeight: 700, paddingTop: 32 }}>
              {phase === 'inhale' ? 'Inhale...' : phase === 'hold' ? 'Hold...' : 'Exhale...'}
            </p>
          </div>
        </div>
      )}

      {active === 'grounding' && (
        <div style={{ marginTop: 24 }}>
          <h2 style={{ color: '#1e3a8a' }}>5-4-3-2-1 Grounding</h2>
          <div style={{ padding: 16, borderRadius: 8, border: '2px solid #2563eb', background: '#f8fafc', marginTop: 16 }}>
            <p style={{ margin: 8 }}>👁️ 5 Things You See</p>
            <p style={{ margin: 8 }}>✋ 4 Things You Feel</p>
            <p style={{ margin: 8 }}>👂 3 Things You Hear</p>
            <p style={{ margin: 8 }}>👃 2 Things You Smell</p>
            <p style={{ margin: 8, color: '#b91c1c', fontWeight: 700 }}>❤️ 1 Self-Affirmation</p>
          </div>
        </div>
      )}

      {active === 'cbt' && (
        <div style={{ marginTop: 24 }}>
          <h2 style={{ color: '#1e3a8a' }}>CBT Micro-Chapters</h2>
          <details style={{ padding: 12, borderRadius: 8, border: '1px solid #e2e8f0', marginTop: 8 }}>
            <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Thought Traps</summary>
            <p style={{ margin: 8, color: '#475569' }}>All-or-nothing, Overgeneralization, Catastrophizing</p>
          </details>
        </div>
      )}
    </main>
  );
}