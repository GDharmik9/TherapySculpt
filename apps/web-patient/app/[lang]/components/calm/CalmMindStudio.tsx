'use client';

import { useEffect, useState } from 'react';
import { calmMind, cbtModules } from '@therapy-sculpt/therapy-content';

const phaseLabels = ['Inhale', 'Hold', 'Exhale', 'Hold'];

export default function CalmMindStudio() {
  const [exerciseId, setExerciseId] = useState('box-breathing');
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [elapsed, setElapsed] = useState(0);
  const exercise = calmMind.breathing.find((item) => item.id === exerciseId) ?? calmMind.breathing[0]!;
  const durations = exercise.phasesSeconds;
  const cycleSeconds = durations.reduce((sum, seconds) => sum + seconds, 0);
  const withinCycle = elapsed % cycleSeconds;
  let phase = 0;
  let phaseStart = 0;
  durations.forEach((duration, index) => {
    if (withinCycle >= phaseStart + duration) {
      phase = index + 1;
      phaseStart += duration;
    }
  });
  const secondsLeft = Math.max(1, (durations[phase] ?? 4) - (withinCycle - phaseStart));
  const cycles = Math.floor(elapsed / cycleSeconds);

  useEffect(() => {
    if (startedAt === null) return;
    const timer = setInterval(() => setElapsed(Math.floor((Date.now() - startedAt) / 1000)), 250);
    return () => clearInterval(timer);
  }, [startedAt]);

  function selectExercise(id: string) {
    setExerciseId(id);
    setStartedAt(null);
    setElapsed(0);
  }

  return (
    <main className="demo-page">
      <section className="demo-hero"><span className="demo-eyebrow">Calm-mind studio</span><h1>A guided pause you can actually use.</h1><p>Follow the breathing pacer, practice sensory grounding, or explore a short CBT educational module. These are self-help tools—not therapy or diagnosis.</p></section>
      <div className="demo-grid" style={{ marginTop: 24 }}>
        <section className="demo-card">
          <h2>Breathing pacer</h2>
          <label htmlFor="breathing-exercise">Choose an exercise</label>
          <select id="breathing-exercise" value={exerciseId} onChange={(event) => selectExercise(event.target.value)} style={{ display: 'block', width: '100%', padding: 12, marginTop: 8, borderRadius: 8, border: '1px solid #cbd5e1' }}>
            {calmMind.breathing.map((item) => <option key={item.id} value={item.id}>{item.name.en}</option>)}
          </select>
          <div role="timer" aria-live="polite" style={{ width: 190, height: 190, margin: '26px auto', borderRadius: '50%', display: 'grid', placeItems: 'center', textAlign: 'center', background: startedAt === null ? '#475569' : '#1d4ed8', color: '#fff' }}>
            <div><strong style={{ display: 'block', fontSize: 28 }}>{phaseLabels[phase]}</strong><span style={{ fontSize: 48 }}>{secondsLeft}</span><small style={{ display: 'block' }}>seconds</small></div>
          </div>
          <p style={{ textAlign: 'center' }}>Completed cycles: <strong>{cycles}</strong></p>
          <div className="demo-actions" style={{ justifyContent: 'center' }}>
            <button className="demo-button" type="button" onClick={() => setStartedAt((value) => value === null ? Date.now() - elapsed * 1000 : null)}>{startedAt === null ? elapsed > 0 ? 'Resume' : 'Start' : 'Pause'}</button>
            <button className="demo-button secondary" type="button" onClick={() => { setStartedAt(null); setElapsed(0); }}>Reset</button>
          </div>
        </section>
        <section className="demo-card"><h2>5-4-3-2-1 grounding</h2><p>{calmMind.grounding54321.en}</p><ol style={{ lineHeight: 2 }}><li>Five things you can see</li><li>Four things you can feel</li><li>Three things you can hear</li><li>Two things you can smell</li><li>One thing you can taste</li></ol><p className="demo-note">Take your time. You do not need to complete every step perfectly.</p></section>
      </div>
      <section style={{ marginTop: 28 }}><h2>CBT micro-chapters</h2><div className="demo-grid">{cbtModules.map((module) => <details className="demo-card" key={module.id}><summary style={{ cursor: 'pointer', fontWeight: 700 }}>{module.title.en}</summary><p>{module.objective.en}</p><ul>{module.activities.map((activity) => <li key={activity.en}>{activity.en}</li>)}</ul><small>{module.disclaimer.en}</small></details>)}</div></section>
      <div className="demo-actions"><a className="demo-button secondary" href="/en/screeners">Take a wellbeing check</a><a className="demo-button secondary" href="/en/safety-plan">Open my safety plan</a></div>
    </main>
  );
}

