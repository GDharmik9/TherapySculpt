import type { FastifyInstance } from 'fastify';
import { demoRepository } from '@therapy-sculpt/database';
import type { CareTier } from '@therapy-sculpt/demo-data';

function page(request: { query: unknown }): { offset: number; limit: number } {
  const query = request.query as { offset?: string; limit?: string };
  return {
    offset: Math.max(0, Math.min(10000, Number.parseInt(query.offset ?? '0', 10) || 0)),
    limit: Math.max(1, Math.min(100, Number.parseInt(query.limit ?? '24', 10) || 24)),
  };
}

export function registerDemoRoutes(app: FastifyInstance): void {
  app.get('/demo/summary', async () => {
    const dataset = await demoRepository.getDataset();
    return {
      source: demoRepository.source,
      synthetic: true,
      userCount: dataset.users.length,
      patientCount: dataset.users.filter((user) => user.role === 'PATIENT').length,
      auditEventCount: dataset.auditEvents.length,
      tiers: ['TIER_1', 'TIER_2', 'TIER_3', 'TIER_4'].map((tier) => ({ tier, count: dataset.users.filter((user) => user.assessment?.careTier === tier).length })),
    };
  });

  app.get('/demo/users', async (request) => {
    const dataset = await demoRepository.getDataset();
    const { offset, limit } = page(request);
    const query = request.query as { role?: string; tier?: string; search?: string };
    const users = dataset.users.filter((user) => {
      if (query.role && user.role !== query.role) return false;
      if (query.tier && user.assessment?.careTier !== query.tier) return false;
      if (query.search && !`${user.displayName} ${user.id} ${user.city}`.toLowerCase().includes(query.search.toLowerCase())) return false;
      return true;
    });
    return { source: demoRepository.source, synthetic: true, total: users.length, offset, limit, users: users.slice(offset, offset + limit) };
  });

  app.get('/demo/triage', async (request) => {
    const dataset = await demoRepository.getDataset();
    const { offset, limit } = page(request);
    const query = request.query as { tier?: CareTier; search?: string };
    const patients = dataset.users.filter((user) => user.role === 'PATIENT' && user.assessment)
      .filter((user) => !query.tier || user.assessment?.careTier === query.tier)
      .filter((user) => !query.search || `${user.displayName} ${user.id} ${user.city}`.toLowerCase().includes(query.search.toLowerCase()))
      .sort((a, b) => (a.assessment?.careTier ?? '').localeCompare(b.assessment?.careTier ?? '') || (b.assessment?.phq9Score ?? 0) - (a.assessment?.phq9Score ?? 0));
    return { source: demoRepository.source, synthetic: true, total: patients.length, offset, limit, users: patients.slice(offset, offset + limit) };
  });

  app.get('/demo/audit', async (request) => {
    const dataset = await demoRepository.getDataset();
    const { offset, limit } = page(request);
    const query = request.query as { action?: string };
    const events = dataset.auditEvents.filter((event) => !query.action || event.action === query.action);
    return { source: demoRepository.source, synthetic: true, total: events.length, offset, limit, events: events.slice(offset, offset + limit) };
  });
}
