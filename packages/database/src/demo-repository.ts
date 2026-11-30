import { createDemoDataset, type CareTier, type DemoAuditEvent, type DemoDataset, type DemoUser } from '@therapy-sculpt/demo-data';

export interface DemoRepository {
  source: 'POSTGRES_DEMO' | 'OFFLINE_DEMO';
  getDataset(): Promise<DemoDataset>;
}

let prismaClient: import('@prisma/client').PrismaClient | undefined;

async function postgresDataset(): Promise<DemoDataset> {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL_NOT_CONFIGURED');
  const { PrismaClient } = await import('@prisma/client');
  prismaClient ??= new PrismaClient();
  const [users, consents, assessments, encounters, audits] = await Promise.all([
    prismaClient.user.findMany({ orderBy: { id: 'asc' } }),
    prismaClient.consentLedger.findMany(),
    prismaClient.screeningAssessment.findMany(),
    prismaClient.clinicalEncounter.findMany(),
    prismaClient.auditLog.findMany({ orderBy: { createdAt: 'asc' } }),
  ]);
  const fallback = createDemoDataset();
  const demoUsers = users.map((user): DemoUser => {
    const fallbackUser = fallback.users.find((item) => item.id === user.id);
    if (!fallbackUser) throw new Error(`UNKNOWN_DEMO_USER_${user.id}`);
    const consent = consents.find((item) => item.userId === user.id);
    const assessment = assessments.find((item) => item.userId === user.id);
    const encounter = encounters.find((item) => item.userId === user.id);
    return {
      ...fallbackUser,
      role: user.role,
      consent: consent ? {
        tierASelfReflection: consent.tierASelfReflection,
        tierBClinicianShare: consent.tierBClinicianShare,
        tierCPrimaryCareHie: consent.tierCPrimaryCareHie,
        status: consent.status,
        grantedAt: consent.grantedAt.toISOString(),
        revokedAt: consent.revokedAt?.toISOString() ?? null,
      } : null,
      assessment: assessment ? {
        ...fallbackUser.assessment!,
        phq9Score: assessment.phq9Score, gad7Score: assessment.gad7Score,
        scoffScore: assessment.scoffScore, signalConfidence: assessment.signalConfidence,
        careTier: assessment.careTier as CareTier,
        criticalFlag: assessment.criticalFlag, assessedAt: assessment.createdAt.toISOString(),
      } : null,
      encounterStatus: encounter?.status as DemoUser['encounterStatus'] ?? fallbackUser.encounterStatus,
      displayName: fallbackUser.displayName,
    };
  });
  const auditEvents: DemoAuditEvent[] = audits.map((audit) => ({
    id: audit.id, timestamp: audit.createdAt.toISOString(), actor: audit.actorId,
    targetUserId: audit.userId ?? 'demo-system', targetPseudonym: `demo-${audit.userId?.slice(-3) ?? 'system'}-pseudonym`,
    action: audit.action as DemoAuditEvent['action'], payload: `Synthetic audit payload hash ${audit.payloadHash}.`,
    payloadHash: audit.payloadHash,
    previousTamperHash: audit.previousTamperHash,
    tamperHash: audit.tamperHash,
    retentionUntil: audit.retentionUntil.toISOString(),
  }));
  return { schemaVersion: 1, generatedAt: fallback.generatedAt, users: demoUsers, auditEvents };
}

export const demoRepository: DemoRepository = {
  source: process.env.DATABASE_URL ? 'POSTGRES_DEMO' : 'OFFLINE_DEMO',
  async getDataset() {
    if (process.env.DEMO_DATA_SOURCE === 'offline') return createDemoDataset();
    try {
      return await postgresDataset();
    } catch (error) {
      console.warn('PostgreSQL demo read unavailable; using deterministic offline demo dataset.', error instanceof Error ? error.message : error);
      return createDemoDataset();
    }
  },
};
