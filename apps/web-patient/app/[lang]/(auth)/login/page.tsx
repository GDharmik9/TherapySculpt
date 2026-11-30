'use client';

import { useState } from 'react';

type DemoPersona = 'PATIENT' | 'TRIAGE_NURSE' | 'PRIMARY_CARE_GP';

const personas: Record<DemoPersona, { label: string; ar: string; role: string; note: string }> = {
  PATIENT: { label: 'Patient', ar: 'مريض', role: 'PATIENT', note: 'Self-referral, screeners, calm-mind tools' },
  TRIAGE_NURSE: { label: 'Triage Nurse', ar: 'ممرض فرز', role: 'TRIAGE_NURSE', note: 'Crisis triage, Gate 2 screening, safety planning' },
  PRIMARY_CARE_GP: { label: 'Primary Care GP', ar: 'طبيب الرعاية الأولية', role: 'PRIMARY_CARE_GP', note: 'Comorbidity brief, FHIR R4 export, clinician dashboard' },
};

export default function Login() {
  const [demo, setDemo] = useState<DemoPersona | null>(null);

  const enterDemo = (persona: DemoPersona) => {
    setDemo(persona);
    localStorage.setItem('therapy-sculpt-demo', persona);
    localStorage.setItem('therapy-sculpt-role', personas[persona].role);
  };

  return <main style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
    <h1>UAE PASS login / تسجيل الدخول عبر UAE PASS</h1>
    <p>Authentication integration placeholder; verify Emirates ID before clinical access.</p>

    <section style={{ marginTop: 32, border: '1px solid #e5e7eb', borderRadius: 12, padding: 20, background: '#f8fafc' }}>
      <h2 style={{ marginTop: 0 }}>Continue as Guest / Evaluator Demo Mode / استمرار كزائر (وضع التقييم التجريبي)</h2>
      <p style={{ fontSize: 14, color: '#64748b' }}>One-click demo personas for BUILD 2036 hackathon judges. No credentials required.</p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
        {Object.entries(personas).map(([key, p]) => (
          <button key={key} onClick={() => enterDemo(key as DemoPersona)} style={{
            padding: '12px 18px', border: '1px solid #2563eb', borderRadius: 8, background: demo === key ? '#2563eb' : '#fff', color: demo === key ? '#fff' : '#2563eb', fontWeight: 600, cursor: 'pointer'
          }}>
            {p.label} / {p.ar}
          </button>
        ))}
      </div>
      {demo && <div style={{ marginTop: 12, padding: 10, borderRadius: 8, background: '#dbeafe', color: '#1e40af', fontSize: 14 }}>
        Demo active: {personas[demo].label} ({personas[demo].role}) — {personas[demo].note}
      </div>}
    </section>
  </main>;
}