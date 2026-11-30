import { describe, expect, it } from 'vitest';
import { createComorbidityDocumentBundle, type ComorbidityAssessmentInput } from './document-bundle.js';

const input: ComorbidityAssessmentInput = {
  patientReference: 'Patient/demo-patient',
  patientAbhaAddress: 'demo-patient@abdm',
  practitionerReference: 'Practitioner/demo-gp',
  practitionerHprId: 'demo-hpr-1042',
  organizationReference: 'Organization/demo-clinic',
  organizationHfrId: 'demo-hfr-2036',
  phq9Score: 14,
  gad7Score: 12,
  scoffScore: 2,
  healthspanScore: 62,
  healthspanRiskTier: 'ELEVATED_ALLOSTATIC_LOAD',
  restingHeartRateZScore: 1.8,
  hrvZScore: -2.1,
  hba1cPercent: 6.1,
  fastingGlucoseMgDl: 112,
  tierCConsent: true,
  authoredAt: '2026-11-30T12:00:00.000Z',
};

describe('comorbidity FHIR R4 document bundle', () => {
  it('contains a document composition and every required clinical resource', () => {
    const bundle = createComorbidityDocumentBundle(input)!;
    const types = bundle.entry!.map((entry) => entry.resource.resourceType);
    expect(bundle.type).toBe('document');
    expect(bundle.timestamp).toBe(input.authoredAt);
    expect(types[0]).toBe('Composition');
    expect(types.filter((type) => type === 'QuestionnaireResponse')).toHaveLength(2);
    expect(types).toContain('Observation');
    expect(types).toContain('CarePlan');
    expect(types).toContain('Consent');
    expect(JSON.stringify(bundle)).toContain('44249-1');
    expect(JSON.stringify(bundle)).toContain('69737-5');
    expect(JSON.stringify(bundle)).toContain('demo-hpr-1042');
    expect(bundle.entry!.every((entry) => entry.fullUrl?.startsWith('urn:uuid:'))).toBe(true);
  });

  it('includes optional measurements only when supplied and never computes scores', () => {
    const minimal = createComorbidityDocumentBundle(input)!;
    const withHbA1cOnly = createComorbidityDocumentBundle({ ...input, hrvZScore: undefined })!;
    expect(JSON.stringify(withHbA1cOnly)).not.toContain('Heart-rate variability Z-score');
    expect(JSON.stringify(minimal)).toContain('"value":62');
    expect(minimal).toEqual(createComorbidityDocumentBundle(input));
  });

  it('refuses export when Tier-C consent is not granted', () => {
    expect(createComorbidityDocumentBundle({ ...input, tierCConsent: false })).toBeNull();
  });

  it('rejects malformed references, identifiers, dates, and non-finite values', () => {
    expect(() => createComorbidityDocumentBundle({ ...input, patientReference: 'not-a-reference' })).toThrow('INVALID_FHIR_REFERENCE');
    expect(() => createComorbidityDocumentBundle({ ...input, patientAbhaAddress: '' })).toThrow('INVALID_FHIR_ABHA');
    expect(() => createComorbidityDocumentBundle({ ...input, authoredAt: 'not-a-date' })).toThrow('INVALID_FHIR_DATE');
    expect(() => createComorbidityDocumentBundle({ ...input, healthspanScore: NaN })).toThrow('INVALID_FHIR_SCORE');
  });
});
