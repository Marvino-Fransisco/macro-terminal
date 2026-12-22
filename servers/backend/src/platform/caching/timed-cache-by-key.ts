import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { createTimedCache } from "./timed-cache";

export function createTimedCacheByKey<TKey, T>(
  loadAsync: (key: TKey) => Promise<T>,
  lifetimeMs: number,
  retryMs: number,
  clock: Clock,
) {
  const caches = new Map<TKey, ReturnType<typeof createTimedCache<T>>>();

  return {
    async getAsync(key: TKey): Promise<T> {
      const cache =
        caches.get(key) ?? createTimedCache(async () => loadAsync(key), lifetimeMs, retryMs, clock);

      caches.set(key, cache);

      return cache.getAsync();
    },
  };
}
