import { createComorbidityDocumentBundle, type Bundle } from '@therapy-sculpt/fhir-models';

export type ScreeningInstrument = 'PHQ-9' | 'GAD-7' | 'SCOFF';

export interface PatientCheckInSnapshot {
  instrument: ScreeningInstrument;
  phq9Score: number;
  gad7Score: number;
  scoffScore: number;
  phq9Question9: number;
  answeredItems: number;
  totalItems: number;
  healthspanIndex: number;
  healthspanRiskTier: string;
  signalConfidence: number;
  restingHeartRate?: number;
  hrv?: number;
  sleepEfficiency?: number;
  hba1c?: number;
  fastingGlucose?: number;
  systolicBP?: number;
  recordedAt: string;
}

const SNAPSHOT_KEY = 'therapysculpt.patient-checkin.v1';
const CONSENT_KEY = 'therapysculpt.consent.v1';

export function savePatientCheckIn(snapshot: PatientCheckInSnapshot): void {
  try {
    localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(snapshot));
  } catch {
    // Keep the live view usable if browser storage is disabled or full.
  }
}

export function loadPatientCheckIn(): PatientCheckInSnapshot | null {
  try {
    const raw = localStorage.getItem(SNAPSHOT_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<PatientCheckInSnapshot>;
    if (
      (value.instrument !== 'PHQ-9' && value.instrument !== 'GAD-7' && value.instrument !== 'SCOFF') ||
      typeof value.healthspanIndex !== 'number' || typeof value.signalConfidence !== 'number'
    ) return null;
    return value as PatientCheckInSnapshot;
  } catch {
    return null;
  }
}

export interface TelemetryPoint {
  day: string;
  hrv: number;
  restingHeartRate: number;
  sleepEfficiency: number;
}

const weekdayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export function createSyntheticTelemetry(days: 7 | 14 | 30): TelemetryPoint[] {
  return Array.from({ length: days }, (_, index) => {
    const wave = Math.sin((index / Math.max(1, days - 1)) * Math.PI * 2);
    const gentleCycle = Math.cos(index * 0.73);
    return {
      day: days === 7 ? weekdayLabels[index % 7]! : String(index + 1),
      hrv: Math.round(54 + wave * 5 + gentleCycle * 2),
      restingHeartRate: Math.round(68 - wave * 3 + gentleCycle),
      sleepEfficiency: Math.round(84 + wave * 4 + gentleCycle * 2),
    };
  });
}

export function hasTierCConsent(): boolean {
  try {
    const saved = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? 'null') as { tierCPrimaryCareHie?: boolean } | null;
    return saved?.tierCPrimaryCareHie === true;
  } catch {
    return false;
  }
}

export function createPatientFhirBundle(snapshot: PatientCheckInSnapshot, tierCConsent: boolean): Bundle | null {
  return createComorbidityDocumentBundle({
    patientReference: 'Patient/demo-patient',
    patientAbhaAddress: 'demo-patient@abdm',
    practitionerReference: 'Practitioner/demo-clinician',
    practitionerHprId: 'DEMO-HPR-001',
    organizationReference: 'Organization/demo-clinic',
    organizationHfrId: 'DEMO-HFR-001',
    phq9Score: snapshot.phq9Score,
    gad7Score: snapshot.gad7Score,
    scoffScore: snapshot.scoffScore,
    healthspanScore: snapshot.healthspanIndex,
    healthspanRiskTier: snapshot.healthspanRiskTier,
    hba1cPercent: snapshot.hba1c,
    fastingGlucoseMgDl: snapshot.fastingGlucose,
    tierCConsent,
    authoredAt: new Date().toISOString(),
  });
}