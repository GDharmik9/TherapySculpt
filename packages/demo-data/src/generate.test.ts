import { describe, expect, it } from 'vitest';
import { createDemoDataset } from './generate.js';

describe('100-user synthetic demo dataset', () => {
  const dataset = createDemoDataset();
  const patients = dataset.users.filter((user) => user.role === 'PATIENT');

  it('contains exactly 100 users and 96 distinct synthetic patients', () => {
    expect(dataset.users).toHaveLength(100);
    expect(patients).toHaveLength(96);
    expect(new Set(dataset.users.map((user) => user.id)).size).toBe(100);
    expect(new Set(dataset.users.map((user) => user.emiratesId)).size).toBe(100);
    expect(dataset.users.every((user) => user.isSynthetic)).toBe(true);
    expect(dataset.users.every((user) => user.displayName.includes('Demo'))).toBe(true);
  });

  it('is deterministic and covers all four care tiers', () => {
    expect(createDemoDataset()).toEqual(dataset);
    for (const tier of ['TIER_1', 'TIER_2', 'TIER_3', 'TIER_4']) {
      expect(patients.filter((user) => user.assessment?.careTier === tier)).toHaveLength(24);
    }
    expect(dataset.auditEvents.length).toBeGreaterThanOrEqual(193);
  });

  it('aligns Q9 crisis cases with the Gate 2 assessment flag', () => {
    for (const patient of patients) {
      expect(patient.assessment!.criticalFlag).toBe(patient.assessment!.phq9Question9 > 0);
      expect(patient.assessment!.healthspanIndex).toBeGreaterThanOrEqual(0);
      expect(patient.assessment!.healthspanIndex).toBeLessThanOrEqual(100);
    }
    expect(patients.filter((user) => user.consent?.status === 'REVOKED').length).toBeGreaterThan(0);
    expect(patients.some((user) => !user.vitals)).toBe(true);
  });

  it('links all audit targets to synthetic users and includes employer denial', () => {
    const ids = new Set(dataset.users.map((user) => user.id));
    expect(dataset.auditEvents.every((event) => ids.has(event.targetUserId))).toBe(true);
    expect(dataset.auditEvents.some((event) => event.action === 'UNAUTHORIZED_HR_READ_BLOCKED')).toBe(true);
  });
});
