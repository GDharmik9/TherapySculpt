'use client';

import { useEffect, useState } from 'react';
import { buildDemoAuditChain, verifyDemoAuditChain, verifyStoredDatabaseChain, webCryptoHashProvider, type DemoAuditRecord } from './audit-chain';
import { loadAuditData } from './data-source';
import type { DemoAuditEvent } from '@therapy-sculpt/demo-data';

function databaseChain(events: DemoAuditEvent[]): DemoAuditRecord[] {
  return events.map((event) => ({
    id: event.id, timestamp: event.timestamp, actor: event.actor,
    targetPseudonym: event.targetPseudonym, targetUserId: event.targetUserId, action: event.action,
    payloadHash: event.payloadHash!, previousTamperHash: event.previousTamperHash ?? null,
    tamperHash: event.tamperHash!, retentionUntil: event.retentionUntil!,
  }));
}

type Filter = 'ALL' | 'CRISIS' | 'FIREWALL' | 'CONSENT';

export default function AuditLedgerClient() {
  const [records, setRecords] = useState<DemoAuditRecord[]>([]);
  const [filter, setFilter] = useState<Filter>('ALL');
  const [selected, setSelected] = useState<DemoAuditRecord | null>(null);
  const [verification, setVerification] = useState('Chain not yet verified in this browser.');
  const [busy, setBusy] = useState(false);
  const [offset, setOffset] = useState(0);
  const [total, setTotal] = useState(0);
  const [source, setSource] = useState('OFFLINE_DEMO');

  useEffect(() => {
    let active = true;
    loadAuditData(filter === 'ALL' ? '' : filter === 'CRISIS' ? 'CRISIS_LOCK_TRIGGERED' : filter === 'FIREWALL' ? 'UNAUTHORIZED_HR_READ_BLOCKED' : '').then(async (data) => {
      if (!active) return;
      setSource(data.source);
      const events = filter === 'CONSENT' ? data.events.filter((event) => event.action.startsWith('CONSENT_')) : data.events;
      setTotal(events.length);
      if (source === 'POSTGRES_DEMO') {
        if (active) setRecords(databaseChain(events));
      } else {
        const chain = await buildDemoAuditChain(events.map((event) => ({
          id: event.id, timestamp: event.timestamp, actor: event.actor,
          targetPseudonym: event.targetPseudonym, action: event.action, payload: event.payload,
        })), webCryptoHashProvider);
        if (active) setRecords(chain);
      }
    }).catch(() => {
      if (active) setVerification('Demo data or Web Crypto is unavailable; chain verification could not run.');
    });
    return () => { active = false; };
  }, [filter]);

  const filtered = records;
  const visibleRecords = filtered.slice(offset, offset + 25);

  async function verify() {
    setBusy(true);
    const valid = source === 'POSTGRES_DEMO'
      ? await verifyStoredDatabaseChain(records, webCryptoHashProvider)
      : await verifyDemoAuditChain(records, webCryptoHashProvider);
    setVerification(valid ? 'VERIFIED_VALID: all demo SHA-256 links and retention dates match.' : 'TAMPER_DETECTED: at least one record or predecessor link is invalid.');
    setBusy(false);
  }

  return (
    <>
      <p style={{ padding: 12, background: '#fffbeb', color: '#92400e', borderRadius: 8 }}>
        Synthetic demo records only. This demonstrates cryptographic verification; it is not a persistent production WORM ledger or legal compliance certification.
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBlock: 16 }}>
        {(['ALL', 'CRISIS', 'FIREWALL', 'CONSENT'] as Filter[]).map((value) => <button key={value} type="button" aria-pressed={filter === value} onClick={() => { setFilter(value); setOffset(0); }} style={{ padding: 8, border: filter === value ? '2px solid #2563eb' : '1px solid #cbd5e1', borderRadius: 6, background: '#fff', cursor: 'pointer' }}>{value === 'ALL' ? 'All events' : value === 'CRISIS' ? 'Crisis interventions' : value === 'FIREWALL' ? 'Blocked employer queries' : 'Consent changes'}</button>)}
        <button type="button" disabled={busy || records.length === 0} onClick={verify} style={{ padding: 8, border: 0, borderRadius: 6, background: '#2563eb', color: '#fff', cursor: 'pointer' }}>{busy ? 'Verifying…' : 'Verify Chain Integrity'}</button>
      </div>
      <p role="status" style={{ color: verification.startsWith('VERIFIED') ? '#166534' : verification.startsWith('TAMPER') ? '#b91c1c' : '#475569', fontWeight: 600 }}>{verification}</p>
      <p style={{ color: '#526078' }}>{total} synthetic events in this view · Source: {source} · Page {Math.floor(offset / 25) + 1} of {Math.max(1, Math.ceil(total / 25))}</p>
      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}><button type="button" disabled={offset === 0} onClick={() => setOffset((value) => Math.max(0, value - 25))}>Previous</button><button type="button" disabled={offset + 25 >= total} onClick={() => setOffset((value) => value + 25)}>Next 25 events</button></div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead><tr style={{ background: '#f1f5f9' }}><th style={{ textAlign: 'start', padding: 10 }}>Timestamp</th><th style={{ textAlign: 'start', padding: 10 }}>Actor</th><th style={{ textAlign: 'start', padding: 10 }}>Action</th><th style={{ textAlign: 'start', padding: 10 }}>SHA-256 / Details</th></tr></thead>
          <tbody>{visibleRecords.map((record) => <tr key={record.id}>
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
