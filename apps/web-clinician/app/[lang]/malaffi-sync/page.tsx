'use client';

export default function MalaffiSync() {
  const fhirBundle = {
    resourceType: 'Bundle',
    type: 'document',
    id: 'consultation-bundle-001',
    entry: [
      {
        resourceType: 'QuestionnaireResponse',
        status: 'completed',
        item: [{ linkId: '1', answer: [{ valueInteger: 14 }] }]
      },
      {
        resourceType: 'Observation',
        status: 'final',
        valueQuantity: { value: 14, unit: 'PHQ-9' }
      },
      {
        resourceType: 'Consent',
        status: 'active',
        scope: { coding: [{ code: 'Tier_C' }] }
      }
    ]
  };

  return (
    <main style={{ padding: 24 }}>
      <h1>Malaffi HIE Preview / مستكشف Malaffi HIE</h1>
      <p style={{ color: '#64748b' }}>FHIR R4 Bundle for HIE integration</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 24 }}>
        <div style={{ padding: 16, borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <h2 style={{ margin: '0 0 16px 0' }}>Raw Clinical Record</h2>
          <div style={{ padding: 12, background: '#f8fafc', borderRadius: 8, fontFamily: 'monospace', fontSize: 12 }}>
            <p style={{ margin: 4 }}><strong>Patient:</strong> Ahmed Al-Mansouri</p>
            <p style={{ margin: 4 }}><strong>PHQ-9:</strong> 14</p>
            <p style={{ margin: 4 }}><strong>GAD-7:</strong> 12</p>
            <p style={{ margin: 4 }}><strong>Consent:</strong> Tier B/C</p>
          </div>
        </div>

        <div style={{ padding: 16, borderRadius: 12, border: '1px solid #e2e8f0' }}>
          <h2 style={{ margin: '0 0 16px 0' }}>FHIR R4 Bundle</h2>
          <pre style={{ background: '#1e293b', color: '#e2e8f0', padding: 12, borderRadius: 8, overflowX: 'auto', fontSize: 12 }}>
{JSON.stringify(fhirBundle, null, 2)}
          </pre>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button style={{ padding: '8px 16px', border: '1px solid #2563eb', borderRadius: 4, background: '#2563eb', color: '#fff', cursor: 'pointer' }}>
              Sync to Malaffi
            </button>
            <button style={{ padding: '8px 16px', border: '1px solid #64748b', borderRadius: 4, background: '#fff', color: '#64748b', cursor: 'pointer' }}>
              Copy JSON
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 24 }}>
        <h2 style={{ color: '#1e3a8a' }}>Field Mapping</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 16 }}>
          <thead>
            <tr style={{ background: '#f1f5f9' }}>
              <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>Raw Field</th>
              <th style={{ padding: 12, textAlign: 'left', border: '1px solid #e2e8f0' }}>FHIR Mapping</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>PHQ-9 Score</td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>Observation.valueInteger</td>
            </tr>
            <tr>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>GAD-7 Score</td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>QuestionnaireResponse.item</td>
            </tr>
            <tr>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>Consent Level</td>
              <td style={{ padding: 12, border: '1px solid #e2e8f0' }}>Consent.scope</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}