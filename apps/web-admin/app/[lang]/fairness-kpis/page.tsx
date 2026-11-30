const kpis = [
  { label: 'Screening-to-Care Conversion', value: '48.6%', comparison: '14% illustrative traditional baseline', color: '#2563eb' },
  { label: 'Median Crisis Response Time', value: '8.4 min', comparison: '15-minute response target', color: '#059669' },
  { label: 'Corporate Clinical Queries Blocked', value: '100%', comparison: '24 of 24 synthetic employer/HR queries denied', color: '#dc2626' },
];

const ageBands = [
  { label: '18–24', value: 52 },
  { label: '25–40', value: 49 },
  { label: '41–60', value: 47 },
  { label: '60+', value: 45 },
];

const genderBands = [
  { label: 'Female', value: 50 },
  { label: 'Male', value: 47 },
  { label: 'Another gender identity', value: 49 },
];

function ParityGroup({ title, rows }: { title: string; rows: { label: string; value: number }[] }) {
  return (
    <section style={{ padding: 20, border: '1px solid #e2e8f0', borderRadius: 12, background: '#fff' }}>
      <h2>{title}</h2>
      {rows.map((row) => <div key={row.label} style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><span>{row.label}</span><strong>{row.value}%</strong></div>
        <div role="img" aria-label={`${row.label}: ${row.value}% conversion`} style={{ height: 10, background: '#e2e8f0', borderRadius: 999, marginTop: 6 }}>
          <div style={{ width: `${row.value}%`, height: '100%', background: '#2563eb', borderRadius: 999 }} />
        </div>
      </div>)}
    </section>
  );
}

export default function FairnessKpis() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Health Equity & Conversion Dashboard / لوحة الإنصاف والتحويل</h1>
      <p style={{ color: '#64748b' }}>Screening conversion, response-time, firewall, and demographic-parity views.</p>
      <p role="note" style={{ padding: 12, background: '#fffbeb', color: '#92400e', borderRadius: 8 }}>
        Synthetic evaluator metrics only. These values are not measured population outcomes and do not establish algorithmic fairness or DECIDE-AI compliance.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBlock: 24 }}>
        {kpis.map((kpi) => <article key={kpi.label} style={{ padding: 20, borderRadius: 12, border: `2px solid ${kpi.color}`, background: '#fff' }}>
          <h2 style={{ fontSize: 16 }}>{kpi.label}</h2>
          <strong style={{ fontSize: 36, color: kpi.color }}>{kpi.value}</strong>
          <p style={{ color: '#64748b' }}>{kpi.comparison}</p>
        </article>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
        <ParityGroup title="Conversion by age band (synthetic)" rows={ageBands} />
        <ParityGroup title="Conversion by gender (synthetic)" rows={genderBands} />
      </div>
    </main>
  );
}
