import type { RegionCode } from '@therapy-sculpt/clinical-core';

export type DemoUserRole = 'PATIENT' | 'CLINICIAN' | 'TRIAGE_NURSE' | 'ADMIN' | 'EMPLOYER' | 'HR' | 'INSURER';
export type CareTier = 'TIER_1' | 'TIER_2' | 'TIER_3' | 'TIER_4';
export type DemoConsentStatus = 'ACTIVE' | 'REVOKED';

export interface DemoConsent {
  tierASelfReflection: boolean;
  tierBClinicianShare: boolean;
  tierCPrimaryCareHie: boolean;
  status: DemoConsentStatus;
  grantedAt: string;
  revokedAt: string | null;
}

export interface DemoAssessment {
  phq9Score: number;
  gad7Score: number;
  scoffScore: number;
  phq9Question9: number;
  healthspanIndex: number;
  neuroMetabolicRiskTier: string;
  signalConfidence: number;
  careTier: CareTier;
  criticalFlag: boolean;
  assessedAt: string;
}

export interface DemoVitals {
  restingHeartRate: number;
  hrvRmssd: number;
  sleepEfficiency: number;
  hba1c?: number;
  fastingGlucose?: number;
  systolicBP?: number;
}

export interface DemoUser {
  id: string;
  emiratesId: string;
  displayName: string;
  role: DemoUserRole;
  region: RegionCode;
  city: string;
  ageBand: '18–24' | '25–40' | '41–60' | '60+';
  gender: 'Female' | 'Male' | 'Another identity';
  consent: DemoConsent | null;
  assessment: DemoAssessment | null;
  vitals: DemoVitals | null;
  clinicianId: string | null;
  encounterStatus: 'SELF_CARE' | 'CBT_ACTIVE' | 'GP_REVIEW' | 'CRISIS_TRIAGE';
  isSynthetic: true;
}

export interface DemoAuditEvent {
  id: string;
  timestamp: string;
  actor: string;
  targetUserId: string;
  targetPseudonym: string;
  action: 'CONSENT_GRANTED_TIER_C' | 'CONSENT_REVOKED' | 'CRISIS_LOCK_TRIGGERED' | 'UNAUTHORIZED_HR_READ_BLOCKED' | 'CLINICAL_CHART_READ';
  payload: string;
  payloadHash?: string;
  previousTamperHash?: string | null;
  tamperHash?: string;
  retentionUntil?: string;
}

export interface DemoDataset {
  schemaVersion: 1;
  generatedAt: string;
  users: DemoUser[];
  auditEvents: DemoAuditEvent[];
}
