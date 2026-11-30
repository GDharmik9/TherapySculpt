import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { buildDemoAuditChain, DEMO_AUDIT_INPUTS, retentionUntil, verifyDemoAuditChain, verifyStoredDatabaseChain } from './audit-chain';

const hashes = {
  async sha256(value: string): Promise<string> {
    return createHash('sha256').update(value).digest('hex');
  },
};

describe('demo SHA-256 audit chain', () => {
  it('chains every record to its predecessor and calculates 25-year retention', async () => {
    const chain = await buildDemoAuditChain(DEMO_AUDIT_INPUTS, hashes);
    expect(chain).toHaveLength(5);
    expect(chain.every((record) => /^[a-f0-9]{64}$/.test(record.tamperHash))).toBe(true);
    expect(chain[0]!.tamperHash).not.toBe(chain[1]!.tamperHash);
    expect(chain[1]!.previousTamperHash).toBe(chain[0]!.tamperHash);
    expect(chain[0]!.retentionUntil).toBe('2051-11-30T08:00:00.000Z');
    expect(await verifyDemoAuditChain(chain, hashes)).toBe(true);
  });

  it('detects altered records and broken predecessor links', async () => {
    const chain = await buildDemoAuditChain(DEMO_AUDIT_INPUTS, hashes);
    const altered = chain.map((record, index) => index === 2 ? { ...record, actor: 'EMPLOYER:ALTERED' } : record);
    expect(await verifyDemoAuditChain(altered, hashes)).toBe(false);
    const brokenLink = chain.map((record, index) => index === 3 ? { ...record, previousTamperHash: '0'.repeat(64) } : record);
    expect(await verifyDemoAuditChain(brokenLink, hashes)).toBe(false);
  });

  it('rejects invalid retention timestamps', () => {
    expect(() => retentionUntil('not-a-date')).toThrow('INVALID_AUDIT_TIMESTAMP');
  });

  it('verifies the stored seed-chain hash input and rejects altered target users', async () => {
    const records = DEMO_AUDIT_INPUTS.map((event, index) => {
      const targetUserId = `demo-user-${String(index + 1).padStart(3, '0')}`;
      const payloadHash = createHash('sha256').update(event.payload).digest('hex');
      const previousTamperHash = index === 0 ? '0'.repeat(64) : '';
      const tamperHash = createHash('sha256').update([previousTamperHash, event.actor, event.action, 'DEMO_PATIENT', targetUserId, payloadHash, event.timestamp].join('|')).digest('hex');
      return {
        id: event.id, timestamp: event.timestamp, actor: event.actor,
        targetPseudonym: event.targetPseudonym, targetUserId, action: event.action,
        payloadHash, previousTamperHash, tamperHash, retentionUntil: retentionUntil(event.timestamp),
      };
    });
    records.forEach((record, index) => {
      if (index > 0) {
        record.previousTamperHash = records[index - 1]!.tamperHash;
        record.tamperHash = createHash('sha256').update([record.previousTamperHash, record.actor, record.action, 'DEMO_PATIENT', record.targetUserId, record.payloadHash, record.timestamp].join('|')).digest('hex');
      }
    });
    expect(await verifyStoredDatabaseChain(records, hashes)).toBe(true);
    expect(await verifyStoredDatabaseChain(records.map((record, index) => index === 1 ? { ...record, targetUserId: 'demo-user-999' } : record), hashes)).toBe(false);
  });
});
