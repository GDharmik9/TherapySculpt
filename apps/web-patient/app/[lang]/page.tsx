import { calculateHealthspanResilienceIndex } from '@therapy-sculpt/clinical-core';

const healthspan = calculateHealthspanResilienceIndex({
  phq9Score: 8,
  gad7Score: 6,
  scoffCount: 1,
  psychometricVelocityDelta: 2,
  wearables: {
    restingHeartRate: [68, 70, 69, 71, 70, 69, 70],
    hrv: [60, 58, 62, 59, 61, 57, 60],
    sleepEfficiency: [85, 83, 84, 86, 82, 85, 84],
  },
  metabolic: {
    hba1c: 5.5,
    fastingGlucose: 95,
    systolicBP: 125,
  },
});

const confidenceColor =
  healthspan.signalConfidence >= 80 ? '#10b981' : healthspan.signalConfidence >= 60 ? '#f59e0b' : '#ef4444';

const tierColor =
  healthspan.neuroMetabolicRiskTier === 'OPTIMAL'
    ? '#10b981'
    : healthspan.neuroMetabolicRiskTier === 'MODERATE_DRIFT'
      ? '#f59e0b'
      : healthspan.neuroMetabolicRiskTier === 'ELEVATED_ALLOSTATIC_LOAD'
        ? '#ef4444'
        : '#b91c1c';

export default function PatientHome() {
  return <main style={{ maxWidth: 800, margin: '0 auto', padding: 24 }}>
    <h1>TherapySculpt / ثيرابي سكولبت</h1>
    <p>Private calm-mind support, screeners, and human care navigation.</p>
    <p>دعم هادئ وسري، وفحوصات، وتوجيه إلى الرعاية الإنسانية.</p>

    <section style={{ marginTop: 32, border: '2px solid #2563eb', borderRadius: 16, padding: 24, background: '#f8fafc' }}>
      <h2 style={{ marginTop: 0, color: '#1e3a8a' }}>Healthspan & Resilience Trajectory / المسار الصحي والمرونة</h2>
      <div style={{ display: 'flex', gap: 24, alignItems: 'baseline', marginBottom: 16 }}>
        <span style={{ fontSize: 48, fontWeight: 800, color: '#1e3a8a' }}>{healthspan.index}</span>
        <span style={{ fontSize: 18, color: '#64748b' }}>Preventive Healthspan Index (0–100)</span>
        <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 20, background: confidenceColor, color: '#fff', fontWeight: 700, fontSize: 14 }}>
          Signal Confidence: {healthspan.signalConfidence}%
        </span>
        <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 20, background: tierColor, color: '#fff', fontWeight: 700, fontSize: 14 }}>
          {healthspan.neuroMetabolicRiskTier}
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 16 }}>
        <div style={{ padding: 12, borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Psychometric Load</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{healthspan.breakdown.psychometricLoad}</div>
        </div>
        <div style={{ padding: 12, borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Autonomic Stability</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{healthspan.breakdown.autonomicInstability}</div>
        </div>
        <div style={{ padding: 12, borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Metabolic Modifier</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{healthspan.breakdown.metabolicRisk}</div>
        </div>
      </div>
      <p style={{ fontSize: 14, color: '#475569', marginBottom: 16 }}>{healthspan.explanation.split('\n\n')[0]}</p>
      <h3 style={{ margin: '20px 0 10px 0', color: '#1e3a8a' }}>Daily Preventive Micro-Habits / العادات الوقائية اليومية</h3>
      <ul style={{ display: 'grid', gap: 8, listStyle: 'none', padding: 0 }}>
        <li style={{ padding: '8px 12px', borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <strong>Sleep cadence:</strong> Consistent bedtime ±30 min, 7–9 hrs, no screens 30 min before sleep
        </li>
        <li style={{ padding: '8px 12px', borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <strong>Autonomic breathing:</strong> 4-7-8 box breathing, 2×5 min daily to raise HRV and lower RHR
        </li>
        <li style={{ padding: '8px 12px', borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <strong>CBT check-in:</strong> 3-column thought record (situation / thought / balanced response) once daily
        </li>
      </ul>
    </section>

    <nav style={{ marginTop: 24 }}>
      <a href="/en/calm-mind">Calm Mind</a> · <a href="/en/screeners">Screeners</a> · <a href="/en/safety-plan">Safety plan</a> · <a href="/en/consent">Consent</a> · <a href="/en/appointments">Appointments</a>
    </nav>
  </main>;
}