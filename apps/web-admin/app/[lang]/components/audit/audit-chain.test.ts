import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { buildDemoAuditChain, DEMO_AUDIT_INPUTS, retentionUntil, verifyDemoAuditChain } from './audit-chain';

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
});
