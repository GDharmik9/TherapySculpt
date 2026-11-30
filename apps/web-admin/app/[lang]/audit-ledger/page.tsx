import AuditLedgerClient from '../components/audit/AuditLedgerClient';

export default function AuditLedger() {
  return (
    <main style={{ padding: 24 }}>
      <h1>25-Year Audit Ledger Inspector / مستكشف سجل التدقيق</h1>
      <p style={{ color: '#64748b' }}>Chained SHA-256 verification with synthetic governance events.</p>
      <AuditLedgerClient />
    </main>
  );
}
