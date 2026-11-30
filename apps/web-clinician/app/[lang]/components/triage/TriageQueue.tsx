'use client';

import { useEffect, useState } from 'react';
import SafetyPlanDialog from './SafetyPlanDialog';

type Tier = 'TIER_1' | 'TIER_2' | 'TIER_3' | 'TIER_4';
interface Patient { id: string; name: string; tier: Tier; phq9Score: number; gad7Score: number; escalationTime: number; }

const tiers: { id: Tier; label: string; color: string }[] = [
  { id: 'TIER_1', label: 'Tier 1: Optimal Resilience / Self-Care', color: '#059669' },
  { id: 'TIER_2', label: 'Tier 2: Mild Physiological Drift / Guided CBT', color: '#d97706' },
  { id: 'TIER_3', label: 'Tier 3: Neuro-Metabolic Risk / GP Brief', color: '#ea580c' },
  { id: 'TIER_4', label: 'Tier 4: Acute Crisis', color: '#dc2626' },
];

export default function TriageQueue() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [now, setNow] = useState(0);
  const [acknowledged, setAcknowledged] = useState<Set<string>>(new Set());
  const [notice, setNotice] = useState('');
  const [showPlan, setShowPlan] = useState(false);

  useEffect(() => {
    const started = Date.now();
    setNow(started);
    setPatients([
      { id: 'TS-1001', name: 'Demo Patient A', tier: 'TIER_1', phq9Score: 3, gad7Score: 2, escalationTime: 0 },
      { id: 'TS-1002', name: 'Demo Patient B', tier: 'TIER_2', phq9Score: 8, gad7Score: 7, escalationTime: 0 },
      { id: 'TS-7719', name: 'Demo Patient C', tier: 'TIER_3', phq9Score: 14, gad7Score: 12, escalationTime: 0 },
      { id: 'TS-8942', name: 'Demo Patient D', tier: 'TIER_4', phq9Score: 24, gad7Score: 18, escalationTime: started - 120000 },
      { id: 'TS-8943', name: 'Demo Patient E', tier: 'TIER_4', phq9Score: 21, gad7Score: 16, escalationTime: started - 540000 },
    ]);
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  function acknowledge(id: string) {
    setAcknowledged((previous) => new Set(previous).add(id));
    setNotice(`Demo alert ${id} acknowledged locally. No external clinician dispatch was made.`);
  }

  return (
    <>
      {notice && <p role="status" style={{ padding: 12, background: '#eff6ff', color: '#1e40af', borderRadius: 8 }}>{notice}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 16, marginTop: 24 }}>
        {tiers.map((tier) => {
          const assigned = patients.filter((patient) => patient.tier === tier.id);
          return (
            <section key={tier.id} aria-labelledby={`${tier.id}-heading`} style={{ border: `2px solid ${tier.color}`, borderRadius: 12, overflow: 'hidden' }}>
              <h2 id={`${tier.id}-heading`} style={{ fontSize: 16, margin: 0, padding: 14, background: tier.color, color: '#fff' }}>{tier.label}</h2>
              <div style={{ padding: 12, display: 'grid', gap: 12 }}>
                {assigned.length === 0 && <p style={{ color: '#94a3b8' }}>No patients in this demo tier.</p>}
                {assigned.map((patient) => <PatientCard key={patient.id} patient={patient} now={now} tier={tier.id} acknowledged={acknowledged.has(patient.id)} onAcknowledge={() => acknowledge(patient.id)} onCall={() => setNotice(`Demo only: video calling is not configured for ${patient.id}. Contact local emergency support for a real crisis.`)} onPlan={() => setShowPlan(true)} />)}
              </div>
            </section>
          );
        })}
      </div>
      {showPlan && <SafetyPlanDialog onClose={() => setShowPlan(false)} />}
    </>
  );
}

function PatientCard({ patient, now, tier, acknowledged, onAcknowledge, onCall, onPlan }: { patient: Patient; now: number; tier: Tier; acknowledged: boolean; onAcknowledge: () => void; onCall: () => void; onPlan: () => void }) {
  const remaining = Math.max(0, 900000 - (now - patient.escalationTime));
  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  return (
    <article style={{ border: '1px solid #e2e8f0', borderRadius: 10, padding: 12, background: '#fff' }}>
      <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>{patient.name}</h3>
      <p style={{ margin: '4px 0', fontSize: 13 }}>{patient.id} · PHQ-9 {patient.phq9Score} · GAD-7 {patient.gad7Score}</p>
      {tier === 'TIER_4' && <>
        <strong style={{ color: remaining === 0 ? '#b91c1c' : remaining < 300000 ? '#d97706' : '#166534', fontSize: 20 }}>{remaining === 0 ? 'SLA EXCEEDED' : `${minutes}:${seconds.toString().padStart(2, '0')} remaining`}</strong>
        <p style={{ fontSize: 12, color: '#64748b' }}>PHQ-9 item 9 positive in this demo alert.</p>
        <div style={{ display: 'grid', gap: 6 }}>
          <button type="button" disabled={acknowledged} onClick={onAcknowledge} style={{ padding: 8, border: 0, borderRadius: 6, background: acknowledged ? '#94a3b8' : '#dc2626', color: '#fff', cursor: acknowledged ? 'default' : 'pointer' }}>{acknowledged ? 'Acknowledged (demo)' : 'Acknowledge Alert'}</button>
          <button type="button" onClick={onCall} style={{ padding: 8, border: '1px solid #2563eb', borderRadius: 6, background: '#fff', color: '#2563eb', cursor: 'pointer' }}>Launch Immediate Call (demo)</button>
          <button type="button" onClick={onPlan} style={{ padding: 8, border: '1px solid #64748b', borderRadius: 6, background: '#fff', color: '#334155', cursor: 'pointer' }}>View Stanley-Brown Plan</button>
        </div>
      </>}
      {tier === 'TIER_3' && <a href="/en/comorbidity-brief" style={{ display: 'block', padding: 8, borderRadius: 6, background: '#0f172a', color: '#fff', textAlign: 'center', textDecoration: 'none' }}>Open Comorbidity Brief</a>}
    </article>
  );
}
