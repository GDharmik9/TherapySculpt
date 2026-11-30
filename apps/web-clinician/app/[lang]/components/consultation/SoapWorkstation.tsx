'use client';

import { useEffect, useState } from 'react';

const emptyNote = { patientId: 'TS-DEMO-7719', subjective: '', objective: '', assessment: 'F41.1 — Generalized anxiety disorder (demo selection)', plan: '' };
type SoapNote = typeof emptyNote;

export default function SoapWorkstation() {
  const [note, setNote] = useState<SoapNote>(emptyNote);
  const [status, setStatus] = useState('Demo consultation — no real patient data or external sync.');

  useEffect(() => {
    const saved = localStorage.getItem('therapy-sculpt-soap-demo');
    if (saved) {
      try { setNote({ ...emptyNote, ...JSON.parse(saved) as Partial<SoapNote> }); } catch { setStatus('Draft could not be restored; starting a new demo note.'); }
    }
  }, []);

  function update(field: keyof SoapNote, value: string) {
    setNote((previous) => ({ ...previous, [field]: value }));
    setStatus('Unsaved changes in this demo draft.');
  }

  function saveDraft() {
    localStorage.setItem('therapy-sculpt-soap-demo', JSON.stringify(note));
    setStatus(`Draft saved in this browser at ${new Date().toLocaleTimeString()}. No external dispatch was made.`);
  }

  return (
    <main className="demo-page">
      <section className="demo-hero"><span className="demo-eyebrow">Clinical consultation</span><h1>Turn the screening picture into a structured care conversation.</h1><p>Prepare a SOAP note using the synthetic patient’s context. Save a local draft, then review the consent-gated FHIR document bundle separately.</p></section>
      <section className="demo-card" style={{ marginTop: 24 }}>
        <h2>Demo patient intake</h2>
        <div className="demo-grid">
          <div><small>Patient reference</small><p><strong>{note.patientId}</strong></p></div>
          <div><small>PHQ-9 / GAD-7</small><p><strong>14 / 12</strong> (synthetic)</p></div>
          <div><small>Preventive context</small><p>Elevated allostatic load with metabolic context</p></div>
        </div>
      </section>
      <section className="demo-card" style={{ marginTop: 18 }}>
        <h2>SOAP note</h2>
        <label htmlFor="soap-subjective"><strong>S · Subjective</strong></label>
        <textarea id="soap-subjective" value={note.subjective} onChange={(event) => update('subjective', event.target.value)} placeholder="Patient-reported sleep, mood, stress, and daily functioning…" style={{ width: '100%', minHeight: 100, padding: 12, marginTop: 8, borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <label htmlFor="soap-objective" style={{ display: 'block', marginTop: 16 }}><strong>O · Objective</strong></label>
        <textarea id="soap-objective" value={note.objective} onChange={(event) => update('objective', event.target.value)} placeholder="Screening scores, consented wearable trends, metabolic markers…" style={{ width: '100%', minHeight: 100, padding: 12, marginTop: 8, borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <label htmlFor="soap-assessment" style={{ display: 'block', marginTop: 16 }}><strong>A · Assessment</strong></label>
        <select id="soap-assessment" value={note.assessment} onChange={(event) => update('assessment', event.target.value)} style={{ width: '100%', padding: 12, marginTop: 8, borderRadius: 8, border: '1px solid #cbd5e1' }}>
          <option>F41.1 — Generalized anxiety disorder (demo selection)</option><option>F32.1 — Major depressive disorder (demo selection)</option><option>E11 — Type 2 diabetes context (demo selection)</option>
        </select>
        <label htmlFor="soap-plan" style={{ display: 'block', marginTop: 16 }}><strong>P · Plan</strong></label>
        <textarea id="soap-plan" value={note.plan} onChange={(event) => update('plan', event.target.value)} placeholder="CBT follow-up, human clinician review, sleep cadence, further assessment…" style={{ width: '100%', minHeight: 100, padding: 12, marginTop: 8, borderRadius: 8, border: '1px solid #cbd5e1' }} />
        <p role="status" className="demo-note" style={{ marginTop: 16 }}>{status}</p>
        <div className="demo-actions"><button className="demo-button" type="button" onClick={saveDraft}>Save local draft</button><a className="demo-button secondary" href="/en/comorbidity-brief">Review FHIR R4 export</a><a className="demo-button secondary" href="/en/triage-board">Back to triage</a></div>
      </section>
    </main>
  );
}
