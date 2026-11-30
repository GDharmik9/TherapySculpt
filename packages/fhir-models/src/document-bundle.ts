import type { Bundle, FhirResource } from './index.js';

export interface ComorbidityAssessmentInput {
  patientReference: string;
  patientAbhaAddress: string;
  practitionerReference: string;
  practitionerHprId: string;
  organizationReference: string;
  organizationHfrId: string;
  phq9Score: number;
  gad7Score: number;
  scoffScore: number;
  healthspanScore: number;
  healthspanRiskTier: string;
  restingHeartRateZScore?: number;
  hrvZScore?: number;
  hba1cPercent?: number;
  fastingGlucoseMgDl?: number;
  tierCConsent: boolean;
  authoredAt: string;
}

export interface CarePlan extends FhirResource {
  resourceType: 'CarePlan';
  status: 'active';
  intent: 'plan';
  title: string;
  subject: { reference: string };
  period: { start: string; end: string };
  activity: { detail: { description: string; status: 'not-started' } }[];
}

const LOINC = 'http://loinc.org';
const REFERENCE_PATTERN = /^[A-Za-z][A-Za-z0-9]*\/[A-Za-z0-9.-]+$/;
const IDENTIFIER_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._:-]*$/;
const ABHA_ADDRESS_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._-]*@abdm$/;

function assertIdentifier(value: string, name: string, pattern: RegExp): void {
  if (!pattern.test(value)) throw new Error(`INVALID_FHIR_${name}`);
}

function questionnaire(
  id: string,
  title: string,
  loincCode: string,
  score: number,
  patientReference: string,
): FhirResource {
  return {
    resourceType: 'QuestionnaireResponse',
    id,
    status: 'completed',
    questionnaire: `https://fhir.therapysculpt.org/Questionnaire/${title}`,
    subject: { reference: patientReference },
    item: [{ linkId: 'total-score', text: title, answer: [{ valueInteger: score }] }],
    code: { coding: [{ system: LOINC, code: loincCode, display: title }] },
  };
}

function observation(
  id: string,
  text: string,
  code: string,
  value: number,
  unit: string,
  patientReference: string,
  loincCode?: string,
): FhirResource {
  return {
    resourceType: 'Observation',
    id,
    status: 'final',
    code: { text, coding: [{ system: loincCode ? LOINC : 'https://fhir.therapysculpt.org/CodeSystem/healthspan', code, display: text }] },
    subject: { reference: patientReference },
    valueQuantity: { value, unit },
  };
}

/** Builds a typed FHIR R4 document bundle from supplied clinical values. No scoring or network calls. */
export function createComorbidityDocumentBundle(input: ComorbidityAssessmentInput): Bundle | null {
  if (!input.tierCConsent) return null;

  [input.patientReference, input.practitionerReference, input.organizationReference]
    .forEach((value) => assertIdentifier(value, 'REFERENCE', REFERENCE_PATTERN));
  assertIdentifier(input.patientAbhaAddress, 'ABHA', ABHA_ADDRESS_PATTERN);
  assertIdentifier(input.practitionerHprId, 'HPR', IDENTIFIER_PATTERN);
  assertIdentifier(input.organizationHfrId, 'HFR', IDENTIFIER_PATTERN);
  if (Number.isNaN(Date.parse(input.authoredAt))) throw new Error('INVALID_FHIR_DATE');
  if ([input.phq9Score, input.gad7Score, input.scoffScore, input.healthspanScore]
    .some((score) => !Number.isFinite(score))) throw new Error('INVALID_FHIR_SCORE');

  const end = new Date(Date.parse(input.authoredAt) + 28 * 86400000).toISOString();
  const composition: FhirResource = {
    resourceType: 'Composition',
    id: 'comorbidity-composition',
    status: 'final',
    type: { coding: [{ system: LOINC, code: '34133-9', display: 'Summarization of episode note' }] },
    title: 'Physical-mental comorbidity and preventive healthspan assessment',
    date: input.authoredAt,
    subject: { reference: input.patientReference, identifier: { system: 'https://abdm.gov.in/abha', value: input.patientAbhaAddress } },
    author: [{ reference: input.practitionerReference, identifier: { system: 'https://abdm.gov.in/hpr', value: input.practitionerHprId } }],
    custodian: { reference: input.organizationReference, identifier: { system: 'https://abdm.gov.in/hfr', value: input.organizationHfrId } },
    section: [{ title: 'Screening, healthspan observations, consent, and stepped-care plan' }],
  };
  const carePlan: CarePlan = {
    resourceType: 'CarePlan', id: 'stepped-care-plan', status: 'active', intent: 'plan',
    title: 'Stepped digital therapeutic and clinician review plan',
    subject: { reference: input.patientReference }, period: { start: input.authoredAt, end },
    activity: [
      { detail: { description: 'Daily calm-mind pacing and CBT check-ins; supportive guidance, not a diagnosis.', status: 'not-started' } },
      { detail: { description: 'Review psychometric and healthspan trends with a qualified clinician within four weeks.', status: 'not-started' } },
    ],
  };
  const consent: FhirResource = {
    resourceType: 'Consent', id: 'tier-c-consent', status: 'active',
    scope: { coding: [{ system: 'http://terminology.hl7.org/CodeSystem/consentscope', code: 'patient-privacy' }] },
    category: [{ coding: [{ system: 'http://loinc.org', code: '59284-0' }] }],
    patient: { reference: input.patientReference },
    provision: { type: 'permit', purpose: ['TIER_C_PRIMARY_CARE_HIE'] },
  };
  const resources: FhirResource[] = [
    composition,
    questionnaire('phq9-response', 'Patient Health Questionnaire 9 item (PHQ-9) total score', '44249-1', input.phq9Score, input.patientReference),
    questionnaire('gad7-response', 'Generalized anxiety disorder 7 item (GAD-7) total score', '69737-5', input.gad7Score, input.patientReference),
    observation('scoff-observation', 'SCOFF screening count', 'SCOFF', input.scoffScore, 'count', input.patientReference),
    observation('healthspan-observation', 'Preventive Healthspan Index', 'S_PHR', input.healthspanScore, 'score', input.patientReference),
  ];
  if (input.restingHeartRateZScore !== undefined) resources.push(observation('rhr-z-observation', 'Resting heart rate Z-score', 'RHR_Z', input.restingHeartRateZScore, 'standard deviation', input.patientReference));
  if (input.hrvZScore !== undefined) resources.push(observation('hrv-z-observation', 'Heart-rate variability Z-score', 'HRV_Z', input.hrvZScore, 'standard deviation', input.patientReference));
  if (input.hba1cPercent !== undefined) resources.push(observation('hba1c-observation', 'Hemoglobin A1c', '4548-4', input.hba1cPercent, '%', input.patientReference, '4548-4'));
  if (input.fastingGlucoseMgDl !== undefined) resources.push(observation('glucose-observation', 'Fasting blood glucose', '1558-6', input.fastingGlucoseMgDl, 'mg/dL', input.patientReference, '1558-6'));
  resources.push(carePlan, consent);

  return {
    resourceType: 'Bundle',
    type: 'document',
    id: 'comorbidity-document-bundle',
    meta: { profile: ['http://hl7.org/fhir/R4/Bundle.html'] },
    timestamp: input.authoredAt,
    entry: resources.map((resource) => ({
      fullUrl: `urn:uuid:${resource.id}`,
      resource: { ...resource, meta: { ...resource.meta, tag: [{ system: 'https://fhir.therapysculpt.org/risk-tier', code: input.healthspanRiskTier }] } },
    })),
  };
}

