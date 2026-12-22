import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";

type Entry<T> = { readonly value: T; readonly expires: number };

export function createTimedCache<T>(
  loadAsync: () => Promise<T>,
  lifetimeMs: number,
  retryMs: number,
  clock: Clock,
) {
  let entry: Entry<T> | undefined;
  let pending: Promise<T> | undefined;

  async function reloadAsync(): Promise<T> {
    try {
      const value = await loadAsync();

      entry = { value, expires: clock.now().getTime() + lifetimeMs };

      return value;
    } catch (error) {
      if (!entry) {
        throw error;
      }

      entry = { value: entry.value, expires: clock.now().getTime() + retryMs };

      return entry.value;
    } finally {
      pending = undefined;
    }
  }

  return {
    async getAsync(): Promise<T> {
      if (entry && entry.expires > clock.now().getTime()) {
        return entry.value;
      }

      pending ??= reloadAsync();

      return pending;
    },
  };
}
