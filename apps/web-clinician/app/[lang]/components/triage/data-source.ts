import { createDemoDataset, type DemoDataset, type DemoUser } from '@therapy-sculpt/demo-data';

export interface TriageResponse {
  source: string;
  total: number;
  users: DemoUser[];
}

export async function loadTriageData(tier: string, search: string, offset: number): Promise<TriageResponse> {
  const params = new URLSearchParams({ limit: '8', offset: String(offset) });
  if (tier) params.set('tier', tier);
  if (search) params.set('search', search);
  const base = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
  try {
    const response = await fetch(`${base}/demo/triage?${params}`, { signal: AbortSignal.timeout(2500) });
    if (!response.ok) throw new Error('DEMO_API_UNAVAILABLE');
    return await response.json() as TriageResponse;
  } catch {
    const dataset: DemoDataset = createDemoDataset();
    const users = dataset.users.filter((user) => user.role === 'PATIENT' && user.assessment)
      .filter((user) => !tier || user.assessment?.careTier === tier)
      .filter((user) => !search || `${user.displayName} ${user.id} ${user.city}`.toLowerCase().includes(search.toLowerCase()))
      .sort((a, b) => (a.assessment?.careTier ?? '').localeCompare(b.assessment?.careTier ?? '') || (b.assessment?.phq9Score ?? 0) - (a.assessment?.phq9Score ?? 0));
    return { source: 'OFFLINE_DEMO', total: users.length, users: users.slice(offset, offset + 8) };
  }
}
