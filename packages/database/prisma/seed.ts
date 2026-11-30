import { createHash } from 'node:crypto';
import { PrismaClient } from '@prisma/client';
import { createDemoDataset } from '@therapy-sculpt/demo-data';
import { auditRetentionDate, buildTamperHashInput } from '../src/index.js';

const prisma = new PrismaClient();
const dataset = createDemoDataset();
const sha256 = (value: string) => createHash('sha256').update(value).digest('hex');

async function seedDemoData() {
  for (const user of dataset.users) {
    await prisma.user.upsert({
      where: { id: user.id },
      update: { emiratesId: user.emiratesId, role: user.role },
      create: { id: user.id, emiratesId: user.emiratesId, role: user.role, emiratesIdVerifiedAt: new Date('2026-01-01T00:00:00.000Z') },
    });
    if (user.consent) {
      await prisma.consentLedger.upsert({
        where: { id: `consent-${user.id}` },
        update: {
          tierASelfReflection: user.consent.tierASelfReflection,
          tierBClinicianShare: user.consent.tierBClinicianShare,
          tierCPrimaryCareHie: user.consent.tierCPrimaryCareHie,
          status: user.consent.status, revokedAt: user.consent.revokedAt ? new Date(user.consent.revokedAt) : null,
        },
        create: {
          id: `consent-${user.id}`, userId: user.id,
          tierASelfReflection: user.consent.tierASelfReflection,
          tierBClinicianShare: user.consent.tierBClinicianShare,
          tierCPrimaryCareHie: user.consent.tierCPrimaryCareHie,
          status: user.consent.status, grantedAt: new Date(user.consent.grantedAt),
          revokedAt: user.consent.revokedAt ? new Date(user.consent.revokedAt) : null,
        },
      });
    }
    if (user.assessment) {
      const a = user.assessment;
      await prisma.screeningAssessment.upsert({
        where: { id: `assessment-${user.id}` },
        update: { phq9Score: a.phq9Score, gad7Score: a.gad7Score, scoffScore: a.scoffScore, signalConfidence: a.signalConfidence, careTier: a.careTier, criticalFlag: a.criticalFlag },
        create: { id: `assessment-${user.id}`, userId: user.id, phq9Score: a.phq9Score, gad7Score: a.gad7Score, scoffScore: a.scoffScore, signalConfidence: a.signalConfidence, careTier: a.careTier, criticalFlag: a.criticalFlag, createdAt: new Date(a.assessedAt) },
      });
      await prisma.clinicalEncounter.upsert({
        where: { id: `encounter-${user.id}` },
        update: { status: user.encounterStatus },
        create: {
          id: `encounter-${user.id}`, userId: user.id,
          clinicianId: user.clinicianId ?? 'demo-unassigned', status: user.encounterStatus,
          soapNote: { synthetic: true, displayName: user.displayName, healthspanIndex: a.healthspanIndex, riskTier: a.neuroMetabolicRiskTier, vitals: user.vitals },
          createdAt: new Date(a.assessedAt), updatedAt: new Date(a.assessedAt),
        },
      });
    }
  }

  let previousTamperHash: string | undefined;
  for (const event of dataset.auditEvents) {
    const createdAt = new Date(event.timestamp);
    const payloadHash = sha256(event.payload);
    const tamperHash = sha256(buildTamperHashInput({
      userId: event.targetUserId, actorId: event.actor, action: event.action,
      resourceType: 'DEMO_PATIENT', resourceId: event.targetUserId,
      payloadHash, previousTamperHash, createdAt,
    }));
    await prisma.auditLog.upsert({
      where: { id: event.id },
      update: {},
      create: {
        id: event.id, userId: event.targetUserId, actorId: event.actor, action: event.action,
        resourceType: 'DEMO_PATIENT', resourceId: event.targetUserId,
        payloadHash, tamperHash, previousTamperHash,
        retentionUntil: auditRetentionDate(createdAt), createdAt,
      },
    });
    previousTamperHash = tamperHash;
  }

  console.log(JSON.stringify({
    users: await prisma.user.count(), consents: await prisma.consentLedger.count(),
    assessments: await prisma.screeningAssessment.count(), encounters: await prisma.clinicalEncounter.count(),
    auditLogs: await prisma.auditLog.count(), syntheticDemoData: true,
  }, null, 2));
}

seedDemoData().catch((error) => { console.error(error); process.exitCode = 1; }).finally(() => prisma.$disconnect());
