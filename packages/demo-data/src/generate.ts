import { calculateHealthspanResilienceIndex, evaluateGate2, type RegionCode } from '@therapy-sculpt/clinical-core';
import type { DemoAssessment, DemoAuditEvent, DemoDataset, DemoUser } from './types.js';

export const DEMO_ANCHOR = '2026-11-30T08:00:00.000Z';
const firstNames = ['Aarav', 'Diya', 'Ishaan', 'Meera', 'Kabir', 'Anaya', 'Vivaan', 'Saanvi', 'Arjun', 'Nisha', 'Rohan', 'Tara', 'Dev', 'Kavya', 'Neel', 'Ira', 'Ayaan', 'Myra', 'Reyansh', 'Zara', 'Aditya', 'Anika', 'Vihaan', 'Sara'];
const lastNames = ['Sharma', 'Iyer', 'Patel', 'Khan', 'Reddy', 'Singh', 'Das', 'Nair', 'Mehta', 'Rao', 'Kapoor', 'Joshi'];
const regions: readonly RegionCode[] = ['IN', 'IN', 'IN', 'US', 'GB', 'AE'];
const cities = ['Bengaluru', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad', 'Chennai', 'Kochi', 'Jaipur'];
const tiers = ['TIER_1', 'TIER_2', 'TIER_3', 'TIER_4'] as const;
const statuses = ['SELF_CARE', 'CBT_ACTIVE', 'GP_REVIEW', 'CRISIS_TRIAGE'] as const;

function score(index: number, tierIndex: number, offset: number): number {
  const maximums = [5, 10, 17, 27];
  const minimums = [0, 5, 10, 18];
  return minimums[tierIndex]! + ((index * 7 + offset * 3) % (maximums[tierIndex]! - minimums[tierIndex]! + 1));
}

function isoMinutes(minutes: number): string {
  return new Date(Date.parse(DEMO_ANCHOR) + minutes * 60000).toISOString();
}

function user(index: number): DemoUser {
  const tierIndex = index % 4;
  const careTier = tiers[tierIndex]!;
  const region = regions[index % regions.length]!;
  const phq9Score = score(index, tierIndex, 1);
  const gad7Score = Math.min(21, score(index, tierIndex, 2));
  const scoffScore = index % 5 === 0 ? 0 : index % 4;
  const phq9Question9 = careTier === 'TIER_4' ? 1 + index % 3 : 0;
  const hasWearables = index % 4 !== 0;
  const vitals = hasWearables ? {
    restingHeartRate: 62 + index % 22,
    hrvRmssd: 28 + index % 38,
    sleepEfficiency: 64 + index % 31,
    hba1c: index % 3 === 0 ? Number((5.1 + (index % 23) / 10).toFixed(1)) : undefined,
    fastingGlucose: index % 3 === 0 ? 86 + index % 65 : undefined,
    systolicBP: index % 3 === 0 ? 112 + index % 44 : undefined,
  } : undefined;
  const healthspan = calculateHealthspanResilienceIndex({
    phq9Score, gad7Score, scoffCount: scoffScore,
    psychometricVelocityDelta: tierIndex - 1,
    wearables: hasWearables ? {
      restingHeartRate: [vitals!.restingHeartRate - 2, vitals!.restingHeartRate, vitals!.restingHeartRate + 3, vitals!.restingHeartRate + 1, vitals!.restingHeartRate - 1, vitals!.restingHeartRate + 2, vitals!.restingHeartRate],
      hrv: [vitals!.hrvRmssd + 3, vitals!.hrvRmssd - 1, vitals!.hrvRmssd + 2, vitals!.hrvRmssd - 3, vitals!.hrvRmssd + 1, vitals!.hrvRmssd - 2, vitals!.hrvRmssd],
      sleepEfficiency: [vitals!.sleepEfficiency - 3, vitals!.sleepEfficiency + 2, vitals!.sleepEfficiency - 1, vitals!.sleepEfficiency, vitals!.sleepEfficiency + 1, vitals!.sleepEfficiency - 2, vitals!.sleepEfficiency],
    } : undefined,
    metabolic: vitals?.hba1c ? { hba1c: vitals.hba1c, fastingGlucose: vitals.fastingGlucose, systolicBP: vitals.systolicBP } : undefined,
  });
  const gate = evaluateGate2({ phq9Question9, regionCode: region });
  const revoked = index % 7 === 0;
  const assessment: DemoAssessment = {
    phq9Score, gad7Score, scoffScore, phq9Question9,
    healthspanIndex: healthspan.index,
    neuroMetabolicRiskTier: healthspan.neuroMetabolicRiskTier,
    signalConfidence: healthspan.signalConfidence,
    careTier, criticalFlag: gate.criticalFlag,
    assessedAt: isoMinutes(index * 13),
  };
  return {
    id: `demo-user-${String(index + 1).padStart(3, '0')}`,
    emiratesId: `784-DEMO-${String(index + 1).padStart(4, '0')}`,
    displayName: `${firstNames[index % firstNames.length]} ${lastNames[index % lastNames.length]} ${String(index + 1).padStart(3, '0')} (Demo)`,
    role: 'PATIENT', region, city: cities[index % cities.length]!,
    ageBand: ['18–24', '25–40', '41–60', '60+'][index % 4] as DemoUser['ageBand'],
    gender: ['Female', 'Male', 'Another identity'][index % 3] as DemoUser['gender'],
    consent: {
      tierASelfReflection: true,
      tierBClinicianShare: !revoked && index % 3 !== 0,
      tierCPrimaryCareHie: !revoked && index % 3 === 0,
      status: revoked ? 'REVOKED' : 'ACTIVE',
      grantedAt: isoMinutes(index * 13 - 4320), revokedAt: revoked ? isoMinutes(index * 13 - 60) : null,
    },
    assessment, vitals: vitals ?? null,
    clinicianId: tierIndex === 0 ? null : 'demo-clinician-gp',
    encounterStatus: statuses[tierIndex]!, isSynthetic: true,
  };
}


function staff(id: string, displayName: string, role: DemoUser['role'], region: RegionCode, numericId: string): DemoUser {
  return {
    id, emiratesId: `784-STAFF-${numericId}`, displayName, role, region,
    city: 'Demo City', ageBand: '25–40', gender: 'Another identity', consent: null,
    assessment: null, vitals: null, clinicianId: null,
    encounterStatus: 'SELF_CARE', isSynthetic: true,
  };
}

export function createDemoDataset(): DemoDataset {
  const users = Array.from({ length: 96 }, (_, index) => user(index));
  users.push(
    staff('demo-nurse-001', 'Demo Triage Nurse', 'TRIAGE_NURSE', 'IN', '101'),
    staff('demo-clinician-gp', 'Demo Family GP', 'CLINICIAN', 'IN', '102'),
    staff('demo-auditor-001', 'Demo Governance Auditor', 'ADMIN', 'IN', '103'),
    staff('demo-employer-001', 'Demo Employer (blocked)', 'EMPLOYER', 'IN', '104'),
  );
  const auditEvents: DemoAuditEvent[] = users.filter((item) => item.role === 'PATIENT').flatMap((item, index) => {
    const timestamp = isoMinutes(index * 17 + 30);
    const targetPseudonym = `demo-${item.id.slice(-3)}-pseudonym`;
    const base = { targetUserId: item.id, targetPseudonym };
    const events: DemoAuditEvent[] = [{
      id: `audit-${String(index * 2 + 1).padStart(3, '0')}`,
      timestamp, actor: `PATIENT:${item.emiratesId}`, ...base,
      action: item.consent?.status === 'REVOKED' ? 'CONSENT_REVOKED' : 'CONSENT_GRANTED_TIER_C',
      payload: `Synthetic ${item.consent?.status.toLowerCase()} consent event for ${item.id}.`,
    }];
    if (item.assessment?.criticalFlag) events.push({
      id: `audit-${String(index * 2 + 2).padStart(3, '0')}`,
      timestamp: isoMinutes(index * 17 + 32), actor: 'SYSTEM:GATE2_GUARD', ...base,
      action: 'CRISIS_LOCK_TRIGGERED', payload: `Synthetic Q9-positive Gate 2 event for ${item.id}.`,
    });
    else events.push({
      id: `audit-${String(index * 2 + 2).padStart(3, '0')}`,
      timestamp: isoMinutes(index * 17 + 32), actor: 'NURSE:HPR-DEMO-1042', ...base,
      action: 'CLINICAL_CHART_READ', payload: `Synthetic chart review for ${item.id}.`,
    });
    return events;
  });
  auditEvents.push({
    id: 'audit-employer-blocked', timestamp: isoMinutes(1800),
    actor: 'EMPLOYER:BLOCKED', targetUserId: 'demo-user-001', targetPseudonym: 'demo-001-pseudonym',
    action: 'UNAUTHORIZED_HR_READ_BLOCKED', payload: 'Synthetic employer-role clinical query denied by API RBAC.',
  });
  return { schemaVersion: 1, generatedAt: DEMO_ANCHOR, users, auditEvents };
}
