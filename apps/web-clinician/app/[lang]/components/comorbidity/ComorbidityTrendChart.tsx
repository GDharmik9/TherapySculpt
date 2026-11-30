import { zScoreDelta } from '@therapy-sculpt/clinical-core';

const trends = [
  { day: 1, glucose: 98, gad7: 5 },
  { day: 30, glucose: 104, gad7: 13 },
  { day: 60, glucose: 126, gad7: 16 },
  { day: 90, glucose: 108, gad7: 8 },
];
const rhr = [72, 75, 74, 78, 76, 73, 75];
const hrv = [48, 45, 47, 44, 46, 43, 45];

export default function ComorbidityTrendChart() {
  const glucosePoints = trends.map((item, index) => `${index * 180 + 40},${220 - (item.glucose - 90) * 4}`).join(' ');
  const anxietyPoints = trends.map((item, index) => `${index * 180 + 40},${220 - item.gad7 * 10}`).join(' ');
  const rhrZ = zScoreDelta(rhr[rhr.length - 1]!, rhr);
  const hrvZ = zScoreDelta(hrv[hrv.length - 1]!, hrv);

  return (
    <section aria-labelledby="comorbidity-trend-title" style={{ marginTop: 24, padding: 20, border: '1px solid #cbd5e1', borderRadius: 16, background: '#fff' }}>
      <h2 id="comorbidity-trend-title">90-Day Glycemic Drift vs. GAD-7 Anxiety</h2>
      <p style={{ color: '#64748b' }}>Synthetic demo observations for interface evaluation; not evidence of causation or a diagnosis.</p>
      <div style={{ display: 'flex', gap: 20, flexWrap: 'wrap', marginBottom: 8 }}>
        <span style={{ color: '#2563eb' }}>— Fasting glucose (mg/dL)</span>
        <span style={{ color: '#dc2626' }}>— GAD-7 score</span>
      </div>
      <svg viewBox="0 0 620 250" role="img" aria-labelledby="trend-chart-title trend-chart-description" style={{ width: '100%', maxHeight: 320, background: '#f8fafc', borderRadius: 8 }}>
        <title id="trend-chart-title">Synthetic glucose and anxiety trends</title>
        <desc id="trend-chart-description">Fasting glucose rises from 98 to 126 mg/dL as GAD-7 rises from 5 to 16, then both improve in this illustrative series.</desc>
        {[40, 100, 160, 220].map((y) => <line key={y} x1="35" x2="580" y1={y} y2={y} stroke="#cbd5e1" />)}
        <polyline points={glucosePoints} fill="none" stroke="#2563eb" strokeWidth="4" />
        <polyline points={anxietyPoints} fill="none" stroke="#dc2626" strokeWidth="4" />
        {trends.map((item, index) => <g key={item.day}>
          <circle cx={index * 180 + 40} cy={220 - (item.glucose - 90) * 4} r="6" fill="#2563eb" />
          <circle cx={index * 180 + 40} cy={220 - item.gad7 * 10} r="6" fill="#dc2626" />
          <text x={index * 180 + 40} y="242" textAnchor="middle" fontSize="12">Day {item.day}</text>
        </g>)}
      </svg>
      <table style={{ width: '100%', marginTop: 12, borderCollapse: 'collapse', fontSize: 13 }}>
        <caption style={{ textAlign: 'start', color: '#64748b', marginBottom: 6 }}>Accessible trend data</caption>
        <thead><tr><th style={{ textAlign: 'start' }}>Day</th><th style={{ textAlign: 'start' }}>Glucose</th><th style={{ textAlign: 'start' }}>GAD-7</th></tr></thead>
        <tbody>{trends.map((item) => <tr key={item.day}><td>{item.day}</td><td>{item.glucose} mg/dL</td><td>{item.gad7}</td></tr>)}</tbody>
      </table>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginTop: 16 }}>
        <article style={{ padding: 12, background: '#eff6ff', borderRadius: 8 }}><strong>RHR Z-score</strong><p>{rhrZ === null ? 'Insufficient baseline' : `${rhrZ >= 0 ? '+' : ''}${rhrZ.toFixed(2)}σ`}</p></article>
        <article style={{ padding: 12, background: '#fef2f2', borderRadius: 8 }}><strong>HRV Z-score</strong><p>{hrvZ === null ? 'Insufficient baseline' : `${hrvZ >= 0 ? '+' : ''}${hrvZ.toFixed(2)}σ`}</p></article>
      </div>
      <p style={{ padding: 12, background: '#fffbeb', color: '#92400e', borderRadius: 8 }}>
        <strong>Review prompt, not a causal conclusion:</strong> In this synthetic series, anxiety elevations precede the glucose peak. Chronic stress can affect autonomic and metabolic regulation; clinicians should assess the actual patient timeline before drawing conclusions.
      </p>
    </section>
  );
}
