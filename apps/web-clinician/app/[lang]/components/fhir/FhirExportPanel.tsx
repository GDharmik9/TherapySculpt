'use client';

import { useMemo, useState } from 'react';
import { zScoreDelta, type HealthspanResult } from '@therapy-sculpt/clinical-core';
import { createComorbidityDocumentBundle } from '@therapy-sculpt/fhir-models';
import FhirBundleModal from './FhirBundleModal';

const rhr = [72, 75, 74, 78, 76, 73, 75];
const hrv = [48, 45, 47, 44, 46, 43, 45];

export default function FhirExportPanel({ healthspan }: { healthspan: HealthspanResult }) {
  const [showModal, setShowModal] = useState(false);
  const bundle = useMemo(() => createComorbidityDocumentBundle({
    patientReference: 'Patient/demo-patient',
    patientAbhaAddress: 'demo-patient@abdm',
    practitionerReference: 'Practitioner/demo-gp',
    practitionerHprId: 'demo-hpr-1042',
    organizationReference: 'Organization/demo-clinic',
    organizationHfrId: 'demo-hfr-2036',
    phq9Score: 14,
    gad7Score: 12,
    scoffScore: 2,
    healthspanScore: healthspan.index,
    healthspanRiskTier: healthspan.neuroMetabolicRiskTier,
    restingHeartRateZScore: zScoreDelta(rhr[rhr.length - 1]!, rhr) ?? undefined,
    hrvZScore: zScoreDelta(hrv[hrv.length - 1]!, hrv) ?? undefined,
    hba1cPercent: 6.1,
    fastingGlucoseMgDl: 112,
    tierCConsent: true,
    authoredAt: '2026-11-30T12:00:00.000Z',
  }), [healthspan]);

  return (
    <section style={{ marginTop: 32, border: '1px solid #2563eb', borderRadius: 12, padding: 20, background: '#f8fafc' }}>
      <h2 style={{ marginTop: 0, color: '#1e3a8a' }}>HL7 FHIR R4 Bundle Export / تصدير حزمة FHIR R4</h2>
      <p style={{ fontSize: 14, color: '#64748b' }}>
        Generate a consent-gated document bundle from this assessment for EMR/HIE review. No external dispatch is performed.
      </p>
      <button type="button" disabled={!bundle} onClick={() => setShowModal(true)} style={{ padding: '10px 18px', border: '1px solid #2563eb', borderRadius: 8, background: bundle ? '#2563eb' : '#94a3b8', color: '#fff', fontWeight: 600, cursor: bundle ? 'pointer' : 'not-allowed' }}>
        Preview & Export FHIR R4 Bundle
      </button>
      {!bundle && <p role="alert" style={{ color: '#b91c1c' }}>Tier-C consent is required before clinical data can be exported.</p>}
      <FhirBundleModal isOpen={showModal} onClose={() => setShowModal(false)} bundle={bundle} />
    </section>
  );
}
