import { calculateHealthspanResilienceIndex } from '@therapy-sculpt/clinical-core';

const healthspan = calculateHealthspanResilienceIndex({
  phq9Score: 8, gad7Score: 6, scoffCount: 1, psychometricVelocityDelta: 2,
  wearables: { restingHeartRate: [68, 70, 69, 71, 70, 69, 70], hrv: [60, 58, 62, 59, 61, 57, 60], sleepEfficiency: [85, 83, 84, 86, 82, 85, 84] },
  metabolic: { hba1c: 5.5, fastingGlucose: 95, systolicBP: 125 },
});

export default function PatientHome() {
  return (
    <main className="demo-page">
      <section className="demo-hero">
        <span className="demo-eyebrow">TherapySculpt · Patient wellbeing companion</span>
        <h1>Understand your wellbeing. Build resilience. Reach help when it matters.</h1>
        <p>Private screening, calm-mind exercises, preventive healthspan guidance, and a personalized safety plan—with clear non-diagnostic explanations.</p>
        <div className="demo-actions">
          <a className="demo-button" href="/en/screeners?demo=PATIENT">Take a wellbeing check</a>
          <a className="demo-button secondary" href="/en/demo-journey">Show the evaluator journey</a>
        </div>
      </section>

      <section style={{ marginTop: 28 }} aria-labelledby="healthspan-home-title">
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div><h2 id="healthspan-home-title">Your Healthspan & Resilience preview</h2><p style={{ color: '#526078' }}>Synthetic demo data · a screening aid, not a diagnosis</p></div>
          <span className="demo-badge">Signal confidence {healthspan.signalConfidence}%</span>
        </div>
        <div className="demo-grid">
          <article className="demo-card"><div className="demo-kpi">{healthspan.index}<small style={{ fontSize: 16, color: '#64748b' }}> / 100</small></div><h3>Preventive Healthspan Index</h3><p>{healthspan.neuroMetabolicRiskTier.replaceAll('_', ' ').toLowerCase()}</p><span className="demo-badge">{healthspan.neuroMetabolicRiskTier}</span></article>
          <article className="demo-card"><div className="demo-kpi">{healthspan.breakdown.psychometricLoad}</div><h3>Psychometric load</h3><p>PHQ-9, GAD-7, SCOFF and 14-day change signals contribute to the composite result.</p></article>
          <article className="demo-card"><div className="demo-kpi">{healthspan.breakdown.autonomicInstability}</div><h3>Autonomic instability</h3><p>Seven-day RHR, HRV, and sleep-efficiency streams provide optional context.</p></article>
          <article className="demo-card"><div className="demo-kpi">{healthspan.breakdown.metabolicRisk}</div><h3>Metabolic risk</h3><p>Optional HbA1c, fasting glucose, and systolic BP provide further preventive context.</p></article>
        </div>
        <p className="demo-note" style={{ marginTop: 18 }}>{healthspan.explanation.split('\n\n')[1]}</p>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2>Choose your next step</h2>
        <div className="demo-grid">
          <a className="demo-card" href="/en/screeners"><h3>Wellbeing screening</h3><p>Step through PHQ-9 or GAD-7, review your healthspan score, and see emergency support if needed.</p><strong>Start screening →</strong></a>
          <a className="demo-card" href="/en/calm-mind"><h3>Calm-mind studio</h3><p>Practice box breathing, 5-4-3-2-1 grounding, and short CBT educational exercises.</p><strong>Open Calm Mind →</strong></a>
          <a className="demo-card" href="/en/safety-plan"><h3>My safety plan</h3><p>Review warning signs, coping strategies, trusted contacts, professionals, and means safety.</p><strong>View Safety Plan →</strong></a>
          <a className="demo-card" href="/en/consent"><h3>Privacy and consent</h3><p>Choose what can be shared for self-reflection, clinician support, or primary-care interoperability.</p><strong>Manage Consent →</strong></a>
          <a className="demo-card" href="/en/appointments"><h3>Human care navigation</h3><p>Explore consultation options and understand when to seek qualified human support.</p><strong>View Appointments →</strong></a>
          <a className="demo-card" href="/en/demo-journey"><h3>Evaluator guide</h3><p>See the full patient-to-clinician-to-governance journey and a six-step presentation script.</p><strong>Open Jury Guide →</strong></a>
        </div>
      </section>

      <section style={{ marginTop: 32 }}>
        <h2>Small habits, visible every day</h2>
        <div className="demo-grid">
          <article className="demo-card"><h3>Sleep cadence</h3><p>Keep a consistent bedtime within 30 minutes and create a screen-free wind-down routine.</p></article>
          <article className="demo-card"><h3>Autonomic breathing</h3><p>Use a short guided breathing session to pause and reconnect with the present moment.</p></article>
          <article className="demo-card"><h3>CBT check-in</h3><p>Write the situation, your thought, and a balanced alternative. This is education, not therapy or diagnosis.</p></article>
        </div>
      </section>
    </main>
  );
}
