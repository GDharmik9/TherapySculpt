import TriageQueue from '../components/triage/TriageQueue';

export default function TriageBoard() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Stepped Care Triage Station / محطة الفرز السريري</h1>
      <p style={{ color: '#64748b' }}>Synthetic patient queue · deterministic tiers · local 15-minute SLA demonstration</p>
      <TriageQueue />
    </main>
  );
}
