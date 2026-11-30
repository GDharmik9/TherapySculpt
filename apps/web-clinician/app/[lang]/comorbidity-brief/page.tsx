import { calculateHealthspanResilienceIndex } from '@therapy-sculpt/clinical-core';
import FhirExportPanel from '../components/fhir/FhirExportPanel';
import ComorbidityTrendChart from '../components/comorbidity/ComorbidityTrendChart';

const healthspan = calculateHealthspanResilienceIndex({
  phq9Score: 14,
  gad7Score: 12,
  scoffCount: 2,
  psychometricVelocityDelta: 4,
  wearables: {
    restingHeartRate: [72, 75, 74, 78, 76, 73, 75],
    hrv: [48, 45, 47, 44, 46, 43, 45],
    sleepEfficiency: [72, 68, 70, 66, 69, 67, 68],
  },
  metabolic: {
    hba1c: 6.1,
    fastingGlucose: 112,
    systolicBP: 138,
  },
});

const riskColor =
  healthspan.neuroMetabolicRiskTier === 'OPTIMAL'
    ? '#10b981'
    : healthspan.neuroMetabolicRiskTier === 'MODERATE_DRIFT'
      ? '#f59e0b'
      : healthspan.neuroMetabolicRiskTier === 'ELEVATED_ALLOSTATIC_LOAD'
        ? '#ef4444'
        : '#b91c1c';

export default function ComorbidityBrief() {
  return <main style={{ maxWidth: 900, margin: '0 auto', padding: 24 }}>
    <h1>GP Comorbidity Brief / ملخص الأمراض المصاحبة للطبيب العام</h1>
    <p>Visible only with Tier B/C consent and never to employers or insurers.</p>

    <section style={{ marginTop: 24, border: '2px solid #b91c1c', borderRadius: 16, padding: 20, background: '#fef2f2' }}>
      <h2 style={{ marginTop: 0, color: '#b91c1c' }}>Allostatic Load & Neuro-Metabolic Risk / carga الاتصالية والمخاطر العصبية الأيضية</h2>
      <div style={{ display: 'flex', gap: 24, alignItems: 'baseline', marginBottom: 16 }}>
        <span style={{ fontSize: 48, fontWeight: 800, color: riskColor }}>{healthspan.index}</span>
        <span style={{ fontSize: 18, color: '#64748b' }}>Preventive Healthspan Index (0–100)</span>
        <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 20, background: riskColor, color: '#fff', fontWeight: 700, fontSize: 14 }}>
          {healthspan.neuroMetabolicRiskTier}
        </span>
        <span style={{ display: 'inline-block', padding: '4px 12px', borderRadius: 20, background: '#1e3a8a', color: '#fff', fontWeight: 700, fontSize: 14 }}>
          Confidence: {healthspan.signalConfidence}%
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12, marginBottom: 16 }}>
        <div style={{ padding: 12, borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Psychometric Load</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{healthspan.breakdown.psychometricLoad}</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>PHQ-9 + GAD-7 + SCOFF</div>
        </div>
        <div style={{ padding: 12, borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Autonomic Instability</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{healthspan.breakdown.autonomicInstability}</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>RHR · HRV · Sleep efficiency</div>
        </div>
        <div style={{ padding: 12, borderRadius: 8, background: '#fff', border: '1px solid #e2e8f0' }}>
          <div style={{ fontSize: 12, color: '#64748b' }}>Metabolic Risk</div>
          <div style={{ fontSize: 16, fontWeight: 700 }}>{healthspan.breakdown.metabolicRisk}</div>
          <div style={{ fontSize: 12, color: '#64748b' }}>HbA1c · Glucose · BP</div>
        </div>
      </div>
      <p style={{ fontSize: 14, color: '#475569' }}>
        Rising GAD-7/PHQ-9 scores correlate with sleep/HRV drift and HbA1c trends. This allostatic load pattern indicates cumulative wear on cardiovascular and metabolic systems from chronic stress exposure.
      </p>
      <p style={{ fontSize: 14, color: '#475569', marginTop: 12 }}>{healthspan.explanation.split('\n\n')[1] ?? healthspan.explanation.split('\n\n')[0]}</p>
    </section>

    <ComorbidityTrendChart />

    <FhirExportPanel healthspan={healthspan} />
  </main>;
}