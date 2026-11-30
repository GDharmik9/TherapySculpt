import type { DemoAuditEvent } from '@therapy-sculpt/demo-data';

export type AuditAction = DemoAuditEvent['action'];

export interface DemoAuditRecord {
  id: string;
  timestamp: string;
  actor: string;
  targetPseudonym: string;
  targetUserId?: string;
  action: AuditAction;
  payloadHash: string;
  previousTamperHash: string | null;
  tamperHash: string;
  retentionUntil: string;
}

export interface AuditInput {
  id: string;
  timestamp: string;
  actor: string;
  targetPseudonym: string;
  action: AuditAction;
  payload: string;
}

export interface HashProvider {
  sha256(value: string): Promise<string>;
}

export const GENESIS_HASH = '0'.repeat(64);
export const AUDIT_RETENTION_YEARS = 25;

/** Browser-compatible SHA-256; no PHI is sent anywhere by this function. */
export const webCryptoHashProvider: HashProvider = {
  async sha256(value: string): Promise<string> {
    const bytes = new TextEncoder().encode(value);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
  },
};

export function auditHashInput(record: Omit<DemoAuditRecord, 'tamperHash'>): string {
  return JSON.stringify({
    id: record.id,
    timestamp: record.timestamp,
    actor: record.actor,
    targetPseudonym: record.targetPseudonym,
    action: record.action,
    payloadHash: record.payloadHash,
    previousTamperHash: record.previousTamperHash,
    retentionUntil: record.retentionUntil,
  });
}

export function retentionUntil(timestamp: string): string {
  const date = new Date(timestamp);
  if (Number.isNaN(date.getTime())) throw new Error('INVALID_AUDIT_TIMESTAMP');
  date.setUTCFullYear(date.getUTCFullYear() + AUDIT_RETENTION_YEARS);
  return date.toISOString();
}

export async function buildDemoAuditChain(inputs: readonly AuditInput[], hashes: HashProvider): Promise<DemoAuditRecord[]> {
  const chain: DemoAuditRecord[] = [];
  for (const input of inputs) {
    const previousTamperHash = chain.at(-1)?.tamperHash ?? GENESIS_HASH;
    const unsigned: Omit<DemoAuditRecord, 'tamperHash'> = {
      id: input.id,
      timestamp: input.timestamp,
      actor: input.actor,
      targetPseudonym: input.targetPseudonym,
      action: input.action,
      payloadHash: await hashes.sha256(input.payload),
      previousTamperHash,
      retentionUntil: retentionUntil(input.timestamp),
    };
    chain.push({ ...unsigned, tamperHash: await hashes.sha256(auditHashInput(unsigned)) });
  }
  return chain;
}

export async function verifyDemoAuditChain(chain: readonly DemoAuditRecord[], hashes: HashProvider): Promise<boolean> {
  let expectedPrevious = GENESIS_HASH;
  for (const record of chain) {
    if (record.previousTamperHash !== expectedPrevious) return false;
    if (record.retentionUntil !== retentionUntil(record.timestamp)) return false;
    const { tamperHash, ...unsigned } = record;
    if (await hashes.sha256(auditHashInput(unsigned)) !== tamperHash) return false;
    expectedPrevious = tamperHash;
  }
  return true;
}

export const DEMO_AUDIT_INPUTS: readonly AuditInput[] = [
  { id: 'AUD-001', timestamp: '2026-11-30T08:00:00.000Z', actor: 'PATIENT:ABHA-DEMO-8921', targetPseudonym: 'demo-target-7f2a', action: 'CONSENT_GRANTED_TIER_C', payload: 'Synthetic Tier-C consent grant for evaluator demo.' },
  { id: 'AUD-002', timestamp: '2026-11-30T08:04:00.000Z', actor: 'SYSTEM:GATE2_GUARD', targetPseudonym: 'demo-target-7f2a', action: 'CRISIS_LOCK_TRIGGERED', payload: 'Synthetic Q9-positive Gate 2 event. No live patient data.' },
  { id: 'AUD-003', timestamp: '2026-11-30T08:06:00.000Z', actor: 'EMPLOYER:BLOCKED', targetPseudonym: 'demo-target-7f2a', action: 'UNAUTHORIZED_HR_READ_BLOCKED', payload: 'Synthetic employer-role clinical query denied by RBAC.' },
  { id: 'AUD-004', timestamp: '2026-11-30T08:10:00.000Z', actor: 'NURSE:HPR-DEMO-1042', targetPseudonym: 'demo-target-7f2a', action: 'CLINICAL_CHART_READ', payload: 'Synthetic clinician chart review for demo.' },
  { id: 'AUD-005', timestamp: '2026-11-30T08:14:00.000Z', actor: 'PATIENT:ABHA-DEMO-8921', targetPseudonym: 'demo-target-7f2a', action: 'CONSENT_REVOKED', payload: 'Synthetic Tier-C consent revocation.' },
];

export async function verifyStoredDatabaseChain(chain: readonly DemoAuditRecord[], hashes: HashProvider): Promise<boolean> {
  let expectedPrevious = GENESIS_HASH;
  for (const record of chain) {
    if (!record.targetUserId || record.previousTamperHash !== expectedPrevious) return false;
    if (record.retentionUntil !== retentionUntil(record.timestamp)) return false;
    const input = [expectedPrevious, record.actor, record.action, 'DEMO_PATIENT', record.targetUserId, record.payloadHash, record.timestamp].join('|');
    if (await hashes.sha256(input) !== record.tamperHash) return false;
    expectedPrevious = record.tamperHash;
  }
  return true;
}
