'use client';

import { useEffect, useState } from 'react';
import type { DemoUser } from '@therapy-sculpt/demo-data';
import { loadTriageData } from './data-source';
import SafetyPlanDialog from './SafetyPlanDialog';

type Tier = NonNullable<DemoUser['assessment']>['careTier'];
type Patient = DemoUser & { tier: Tier; escalationTime: number };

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
  const [tier, setTier] = useState<Tier | ''>('');
  const [search, setSearch] = useState('');
  const [query, setQuery] = useState('');
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [source, setSource] = useState('OFFLINE_DEMO');

  useEffect(() => {
    let active = true;
    const started = Date.now();
    setNow(started);
    loadTriageData(tier, query, offset).then((data) => {
      if (!active) return;
      setSource(data.source);
      setTotal(data.total);
      setPatients(data.users.map((user): Patient => ({
        ...user, tier: user.assessment!.careTier,
        escalationTime: user.assessment!.criticalFlag ? started - 120000 : 0,
      })));
    });
    return () => { active = false; };
  }, [tier, query, offset]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  function acknowledge(id: string) {
    setAcknowledged((previous) => new Set(previous).add(id));
    setNotice(`Demo alert ${id} acknowledged locally. No external clinician dispatch was made.`);
  }

  return (
    <>
      <section aria-label="Triage filters" style={{ padding: 16, background: '#fff', border: '1px solid #dbe4ef', borderRadius: 12, marginBottom: 16 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'end' }}>
          <label style={{ flex: '1 1 240px' }}>Search name, ID, or city<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="e.g. Aarav or demo-user-042" style={{ display: 'block', width: '100%', padding: 10, marginTop: 6, border: '1px solid #cbd5e1', borderRadius: 8 }} /></label>
          <label>Tier<select value={tier} onChange={(event) => { setTier(event.target.value as Tier | ''); setOffset(0); }} style={{ display: 'block', padding: 10, marginTop: 6, border: '1px solid #cbd5e1', borderRadius: 8 }}><option value="">All 96 patients</option><option value="TIER_1">Tier 1 · Optimal</option><option value="TIER_2">Tier 2 · Mild drift</option><option value="TIER_3">Tier 3 · Neuro-metabolic</option><option value="TIER_4">Tier 4 · Crisis</option></select></label>
          <button type="button" className="demo-button" onClick={() => { setQuery(search); setOffset(0); }}>Apply filters</button>
        </div>
        <p style={{ color: '#526078', marginBottom: 0 }}><strong>{total}</strong> synthetic patients in this view · Source: <strong>{source}</strong> · Page {Math.floor(offset / 8) + 1} of {Math.max(1, Math.ceil(total / 8))}</p>
        <div style={{ display: 'flex', gap: 10 }}><button type="button" disabled={offset === 0} onClick={() => setOffset((value) => Math.max(0, value - 8))}>Previous</button><button type="button" disabled={offset + 8 >= total} onClick={() => setOffset((value) => value + 8)}>Next 8 patients</button></div>
      </section>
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
      <h3 style={{ margin: '0 0 8px', fontSize: 16 }}>{patient.displayName}</h3>
      <p style={{ margin: '4px 0', fontSize: 13 }}>{patient.id} · {patient.city} · {patient.region}</p>
      <p style={{ margin: '4px 0', fontSize: 13 }}>PHQ-9 {patient.assessment?.phq9Score} · GAD-7 {patient.assessment?.gad7Score} · Healthspan {patient.assessment?.healthspanIndex}</p>
      <p style={{ margin: '4px 0', fontSize: 12, color: '#64748b' }}>Consent: {patient.consent?.status} · Signal confidence {patient.assessment?.signalConfidence}%</p>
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
