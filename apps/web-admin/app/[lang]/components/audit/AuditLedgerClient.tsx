'use client';

import { useEffect, useState } from 'react';
import { buildDemoAuditChain, DEMO_AUDIT_INPUTS, verifyDemoAuditChain, webCryptoHashProvider, type DemoAuditRecord } from './audit-chain';

type Filter = 'ALL' | 'CRISIS' | 'FIREWALL' | 'CONSENT';

export default function AuditLedgerClient() {
  const [records, setRecords] = useState<DemoAuditRecord[]>([]);
  const [filter, setFilter] = useState<Filter>('ALL');
  const [selected, setSelected] = useState<DemoAuditRecord | null>(null);
  const [verification, setVerification] = useState('Chain not yet verified in this browser.');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    buildDemoAuditChain(DEMO_AUDIT_INPUTS, webCryptoHashProvider).then((chain) => {
      if (active) setRecords(chain);
    }).catch(() => {
      if (active) setVerification('Web Crypto is unavailable; chain verification could not run.');
    });
    return () => { active = false; };
  }, []);

  const filtered = records.filter((record) => {
    if (filter === 'CRISIS') return record.action === 'CRISIS_LOCK_TRIGGERED';
    if (filter === 'FIREWALL') return record.action === 'UNAUTHORIZED_HR_READ_BLOCKED';
    if (filter === 'CONSENT') return record.action.startsWith('CONSENT_');
    return true;
  });

  async function verify() {
    setBusy(true);
    const valid = await verifyDemoAuditChain(records, webCryptoHashProvider);
    setVerification(valid ? 'VERIFIED_VALID: all demo SHA-256 links and retention dates match.' : 'TAMPER_DETECTED: at least one record or predecessor link is invalid.');
    setBusy(false);
  }

  return (
    <>
      <p style={{ padding: 12, background: '#fffbeb', color: '#92400e', borderRadius: 8 }}>
        Synthetic demo records only. This demonstrates cryptographic verification; it is not a persistent production WORM ledger or legal compliance certification.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBlock: 16 }}>
        {(['ALL', 'CRISIS', 'FIREWALL', 'CONSENT'] as Filter[]).map((value) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} style={{ padding: 8, border: filter === value ? '2px solid #2563eb' : '1px solid #cbd5e1', borderRadius: 6, background: '#fff', cursor: 'pointer' }}>{value === 'ALL' ? 'All events' : value === 'CRISIS' ? 'Crisis interventions' : value === 'FIREWALL' ? 'Blocked employer queries' : 'Consent changes'}</button>)}
        <button type="button" disabled={busy || records.length === 0} onClick={verify} style={{ padding: 8, border: 0, borderRadius: 6, background: '#2563eb', color: '#fff', cursor: 'pointer' }}>{busy ? 'Verifying…' : 'Verify Chain Integrity'}</button>
      </div>
      <p role="status" style={{ color: verification.startsWith('VERIFIED') ? '#166534' : verification.startsWith('TAMPER') ? '#b91c1c' : '#475569', fontWeight: 600 }}>{verification}</p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead><tr style={{ background: '#f1f5f9' }}><th style={{ textAlign: 'start', padding: 10 }}>Timestamp</th><th style={{ textAlign: 'start', padding: 10 }}>Actor</th><th style={{ textAlign: 'start', padding: 10 }}>Action</th><th style={{ textAlign: 'start', padding: 10 }}>SHA-256 / Details</th></tr></thead>
          <tbody>{filtered.map((record) => <tr key={record.id}>
            <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>{record.timestamp}</td>
            <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>{record.actor}</td>
            <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}>{record.action}</td>
            <td style={{ padding: 10, borderBottom: '1px solid #e2e8f0' }}><code>{record.tamperHash.slice(0, 16)}…</code> <button type="button" onClick={() => setSelected(record)} style={{ marginInlineStart: 8, cursor: 'pointer' }}>Inspect</button></td>
          </tr>)}</tbody>
        </table>
      </div>
      {filtered.length === 0 && <p>No synthetic records match this filter.</p>}
      {selected && <div role="dialog" aria-modal="true" aria-labelledby="audit-detail-title" style={{ position: 'fixed', inset: 0, background: 'rgba(15,23,42,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, zIndex: 50 }}>
        <section style={{ background: '#fff', padding: 24, borderRadius: 12, maxWidth: 760, width: '100%', overflowWrap: 'anywhere' }}>
          <h2 id="audit-detail-title">{selected.id} — hash-link inspection</h2>
          <dl>
            <dt><strong>Actor</strong></dt><dd>{selected.actor}</dd>
            <dt><strong>Target pseudonym</strong></dt><dd>{selected.targetPseudonym}</dd>
            <dt><strong>Previous SHA-256</strong></dt><dd><code>{selected.previousTamperHash}</code></dd>
            <dt><strong>Current SHA-256</strong></dt><dd><code>{selected.tamperHash}</code></dd>
            <dt><strong>Payload SHA-256</strong></dt><dd><code>{selected.payloadHash}</code></dd>
            <dt><strong>Retention until</strong></dt><dd>{selected.retentionUntil}</dd>
          </dl>
          <button type="button" onClick={() => setSelected(null)} style={{ padding: 10, cursor: 'pointer' }}>Close inspection</button>
        </section>
      </div>}
    </>
  );
}
