import { expect, test } from "bun:test";
import { createTimedCache } from "@/platform/caching/timed-cache";

test("a cache reloads after its lifetime and keeps the old value when that fails", async () => {
  let now = 0;
  let calls = 0;

  const cache = createTimedCache(
    async () => {
      calls += 1;

      if (calls === 2) {
        throw new Error("down");
      }

      return calls;
    },
    100,
    10,
    { now: () => new Date(now) },
  );

  expect(await Promise.all([cache.getAsync(), cache.getAsync()])).toEqual([1, 1]);
  now = 100;
  expect(await cache.getAsync()).toBe(1);
  expect(calls).toBe(2);
  now = 110;
  expect(await cache.getAsync()).toBe(3);
});
