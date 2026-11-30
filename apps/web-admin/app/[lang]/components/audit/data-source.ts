import { createDemoDataset, type DemoAuditEvent } from '@therapy-sculpt/demo-data';

export interface AuditResponse {
  source: string;
  total: number;
  events: DemoAuditEvent[];
}

export async function loadAuditData(action: string): Promise<AuditResponse> {
  const params = new URLSearchParams({ limit: '250', offset: '0' });
  if (action) params.set('action', action);
  try {
    const base = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
    const response = await fetch(`${base}/demo/audit?${params}`, { signal: AbortSignal.timeout(2500) });
    if (!response.ok) throw new Error('DEMO_API_UNAVAILABLE');
    return await response.json() as AuditResponse;
  } catch {
    const dataset = createDemoDataset();
    const events = dataset.auditEvents.filter((event) => !action || event.action === action);
    return { source: 'OFFLINE_DEMO', total: events.length, events };
  }
}
