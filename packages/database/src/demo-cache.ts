import { Redis } from 'ioredis';
import type { DemoDataset } from '@therapy-sculpt/demo-data';

export type DemoCacheStatus = 'REDIS_HIT' | 'REDIS_MISS' | 'BYPASS';

export interface DemoCache {
  get(): Promise<DemoDataset | undefined>;
  set(dataset: DemoDataset): Promise<void>;
  close(): Promise<void>;
}

/** Short-lived cache for the public synthetic demo dataset only, never clinical decisions. */
export function createDemoCache(ttlSeconds = 60): DemoCache {
  const redisUrl = process.env.REDIS_URL;
  if (!redisUrl) return { async get() { return undefined; }, async set() {}, async close() {} };
  let client: Redis | undefined;
  const getClient = () => {
    client ??= new Redis(redisUrl, {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
      connectTimeout: 3000,
      commandTimeout: 3000,
      enableOfflineQueue: false,
      tls: redisUrl.startsWith('rediss://') ? {} : undefined,
    });
    client.on('error', () => { /* Repository falls back to its source; no sensitive error logging. */ });
    return client;
  };
  return {
    async get() {
      const redis = getClient();
      if (redis.status === 'wait') await redis.connect();
      const value = await redis.get('therapysculpt:demo:dataset:v1');
      return value ? JSON.parse(value) as DemoDataset : undefined;
    },
    async set(dataset) {
      const redis = getClient();
      if (redis.status === 'wait') await redis.connect();
      await redis.set('therapysculpt:demo:dataset:v1', JSON.stringify(dataset), 'EX', ttlSeconds);
    },
    async close() {
      if (client && client.status !== 'end') await client.quit();
    },
  };
}
