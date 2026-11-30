export default function ClinicianHome() {
  return (
    <main className="demo-page">
      <section className="demo-hero">
        <span className="demo-eyebrow">TherapySculpt · Clinical decision support</span>
        <h1>See the next patient who needs you—and the context behind the score.</h1>
        <p>A stepped-care workspace for crisis triage, physical-mental comorbidity review, SOAP documentation, and consent-gated FHIR R4 export.</p>
        <div className="demo-actions"><a className="demo-button warning" href="/en/triage-board?demo=TRIAGE_NURSE">Open live demo triage</a><a className="demo-button secondary" href="/en/comorbidity-brief?demo=PRIMARY_CARE_GP">Open GP Brief</a></div>
      </section>
      <section style={{ marginTop: 28 }}>
        <h2>Today’s synthetic patient queue</h2>
        <div className="demo-grid">
          <a className="demo-card" href="/en/triage-board"><span className="demo-badge" style={{ background: '#fee2e2', color: '#991b1b' }}>2 acute alerts</span><h3>Tier 4 · Crisis response</h3><p>Independent 15-minute SLA timers, acknowledgment state, and Stanley-Brown safety-plan review.</p><strong>Review urgent queue →</strong></a>
          <a className="demo-card" href="/en/comorbidity-brief"><span className="demo-badge" style={{ background: '#ffedd5', color: '#9a3412' }}>GP review</span><h3>Tier 3 · Neuro-metabolic risk</h3><p>Review healthspan breakdown, anxiety/glucose trends, and RHR/HRV drift before consultation.</p><strong>Open comorbidity brief →</strong></a>
          <a className="demo-card" href="/en/consultations"><span className="demo-badge">Draft locally</span><h3>Consultation & SOAP</h3><p>Prepare a structured subjective, objective, assessment, and plan note with local draft persistence.</p><strong>Start consultation →</strong></a>
          <a className="demo-card" href="/en/malaffi-sync"><span className="demo-badge">FHIR R4</span><h3>Interoperability inspector</h3><p>Review the document-bundle structure and mapping boundary for future HIE integration.</p><strong>Inspect FHIR workflow →</strong></a>
        </div>
      </section>
      <section style={{ marginTop: 32 }}>
        <h2>From screening to safer handoff</h2>
        <ol className="demo-steps">
          <li><h3>Prioritize acute need</h3><p>Gate 2 positive cases are visibly separated from lower-acuity wellbeing screening. Triage actions are demo-only and do not claim live dispatch.</p></li>
          <li><h3>Understand physical-mental context</h3><p>Review psychometric, autonomic, and metabolic patterns without treating correlations as diagnoses or causal proof.</p></li>
          <li><h3>Export only with consent</h3><p>The FHIR document builder includes composition, PHQ-9/GAD-7 responses, observations, a care plan, and consent. Tier-C consent is required.</p></li>
        </ol>
      </section>
      <p className="demo-note" style={{ marginTop: 24 }}>All displayed patients and observations are synthetic evaluator data. This workstation does not connect to a live EMR, clinical dispatch service, or real patient record.</p>
    </main>
  );
}
