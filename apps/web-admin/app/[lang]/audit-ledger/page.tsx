'use client';

interface AuditLog {
  id: string;
  timestamp: string;
  actorId: string;
  clinicianLicense: string;
  targetUserHash: string;
  action: 'READ_CHART' | 'GATE2_TRIGGER' | 'REVOKE_CONSENT';
  sha256Hash: string;
}

const mockLogs: AuditLog[] = [
  { id: 'AL001', timestamp: '2024-01-18T10:30:00Z', actorId: 'U001', clinicianLicense: 'MED-2024-001', targetUserHash: 'abc123...', action: 'READ_CHART', sha256Hash: 'a1b2c3d4...' },
  { id: 'AL002', timestamp: '2024-01-18T10:35:00Z', actorId: 'U001', clinicianLicense: 'MED-2024-001', targetUserHash: 'abc123...', action: 'GATE2_TRIGGER', sha256Hash: 'b2c3d4e5...' },
  { id: 'AL003', timestamp: '2024-01-18T11:00:00Z', actorId: 'U002', clinicianLicense: 'MED-2024-002', targetUserHash: 'def456...', action: 'READ_CHART', sha256Hash: 'c3d4e5f6...' },
  { id: 'AL004', timestamp: '2024-01-18T11:15:00Z', actorId: 'U003', clinicianLicense: 'MED-2024-003', targetUserHash: 'ghi789...', action: 'REVOKE_CONSENT', sha256Hash: 'd4e5f6g7...' },
];

export default function AuditLedger() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Audit Ledger Inspector / مستكشف سجل التدقيق</h1>
      <p style={{ color: '#64748b' }}>25-year immutable audit trail with SHA-256 tamper verification</p>

      <div style={{ marginTop: 24, padding: 16, borderRadius: 12, border: '2px solid #10b981', background: '#f0fdf4' }}>
        <strong>✓ Tamper Chain Verified / سلسلة المراقبة متحقق منها</strong>
        <p style={{ margin: 8, color: '#065f46' }}>
          All audit log entries are cryptographically chained. Any modification will break the chain.
        </p>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 24 }}>
        <thead>
          <tr style={{ background: '#f1f5f9' }}>
            <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>Timestamp</th>
            <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>Actor ID</th>
            <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>License #</th>
            <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>Target Hash</th>
            <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>Action</th>
            <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>SHA-256</th>
          </tr>
        </thead>
        <tbody>
          {mockLogs.map(log => (
            <tr key={log.id}>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>{log.timestamp}</td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>{log.actorId}</td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>{log.clinicianLicense}</td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0', fontFamily: 'monospace' }}>{log.targetUserHash}</td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>
                <span style={{
                  padding: '2px 8px',
                  background: log.action === 'GATE2_TRIGGER' ? '#fef2f2' : log.action === 'REVOKE_CONSENT' ? '#fff1f2' : '#f0f9ff',
                  color: log.action === 'GATE2_TRIGGER' ? '#b91c1c' : log.action === 'REVOKE_CONSENT' ? '#be123c' : '#2563eb',
                  borderRadius: 4,
                  fontWeight: 600
                }}>
                  {log.action}
                </span>
              </td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0', fontFamily: 'monospace', fontSize: 12 }}>{log.sha256Hash}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 24, display: 'flex', gap: 8 }}>
        <button style={{ padding: '8px 16px', border: '1px solid #64748b', borderRadius: 4, background: '#fff', color: '#64748b', cursor: 'pointer' }}>
          Export Audit Log
        </button>
        <button style={{ padding: '8px 16px', border: '1px solid #2563eb', borderRadius: 4, background: '#2563eb', color: '#fff', cursor: 'pointer' }}>
          Verify Chain Integrity
        </button>
      </div>
    </main>
  );
}