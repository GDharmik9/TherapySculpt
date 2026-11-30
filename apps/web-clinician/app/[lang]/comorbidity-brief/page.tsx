import { calculateHealthspanResilienceIndex } from '@therapy-sculpt/clinical-core';
import type { Bundle, QuestionnaireResponse } from '@therapy-sculpt/fhir-models';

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

function fhirBundle(): Bundle {
  return {
    resourceType: 'Bundle',
    type: 'document',
    id: 'comorbidity-brief-bundle',
    meta: { profile: ['http://hl7.org/fhir/R4/Bundle.html'] },
    entry: [
      {
        fullUrl: 'urn:uuid:questionnaire-response-001',
        resource: {
          resourceType: 'QuestionnaireResponse',
          status: 'completed',
          questionnaire: 'https://fhir.therapysculpt.org/QuestionnaireResponse/phq9-gad7-scoff',
          subject: { reference: 'Patient/demo-001' },
          item: [
            { linkId: '1', answer: [{ valueInteger: healthspan.breakdown.psychometricLoad }] },
            { linkId: '2', answer: [{ valueInteger: healthspan.breakdown.autonomicInstability }] },
            { linkId: '3', answer: [{ valueInteger: healthspan.breakdown.metabolicRisk }] },
          ],
        } as QuestionnaireResponse,
      },
    ],
  };
}

export default function ComorbidityBrief() {
  const bundle = fhirBundle();
  const bundleJson = JSON.stringify(bundle, null, 2);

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

    <section style={{ marginTop: 32, border: '1px solid #2563eb', borderRadius: 12, padding: 20, background: '#f8fafc' }}>
      <h2 style={{ marginTop: 0, color: '#1e3a8a' }}>HL7 FHIR R4 Bundle Export / تصدير حزمة FHIR R4</h2>
      <p style={{ fontSize: 14, color: '#64748b' }}>One-click export of the comorbidity assessment as a FHIR R4 Bundle for EMR/HIE integration.</p>
      <button
        onClick={() => navigator.clipboard.writeText(bundleJson)}
        style={{ padding: '10px 18px', border: '1px solid #2563eb', borderRadius: 8, background: '#2563eb', color: '#fff', fontWeight: 600, cursor: 'pointer', marginRight: 8 }}
      >
        Copy Bundle JSON
      </button>
      <button
        onClick={() => {
          const blob = new Blob([bundleJson], { type: 'application/fhir+json' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'comorbidity-brief-bundle.json';
          a.click();
          URL.revokeObjectURL(url);
        }}
        style={{ padding: '10px 18px', border: '1px solid #2563eb', borderRadius: 8, background: '#fff', color: '#2563eb', fontWeight: 600, cursor: 'pointer' }}
      >
        Download Bundle
      </button>
      <pre style={{ marginTop: 16, padding: 16, borderRadius: 8, background: '#1e293b', color: '#e2e8f0', overflowX: 'auto', fontSize: 12 }}>{bundleJson}</pre>
    </section>
  </main>;
}