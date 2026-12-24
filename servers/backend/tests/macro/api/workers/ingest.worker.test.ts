import { createIngestWorker } from "@/modules/macro/api/workers/ingest.worker";
import { expect, test } from "bun:test";

test("a stalled BIS request cannot block FRED or claim a second BIS series", async () => {
  const pending = Promise.withResolvers<void>();
  const claims: string[] = [];
  const completed: string[] = [];

  const tick = createIngestWorker(
    {
      async claimDueSeriesAsync(limit, provider) {
        if (!provider) {
          throw new Error("Missing provider");
        }

        claims.push(provider + limit);

        return [{ provider, seriesId: provider }];
      },
      async ingestSeriesAsync({ seriesId }) {
        if (seriesId === "bis") {
          await pending.promise;
        }

        completed.push(seriesId);

        return { rowsFetched: 1, rowsInserted: 1 };
      },
    },
    { now: () => new Date(0) },
  );

  const stalled = tick("bis");

  await tick("bis");
  await tick("fred");

  expect(claims).toEqual(["bis1", "fred1"]);

  expect(completed).toEqual(["fred"]);

  pending.resolve();
  await stalled;

  expect(completed).toEqual(["fred", "bis"]);
});

test("five consecutive 503s pause only BIS and a successful probe resets it", async () => {
  let now = 0;
  let failures = 0;

  const tick = createIngestWorker(
    {
      async claimDueSeriesAsync(_, provider) {
        return provider ? [{ provider, seriesId: provider }] : [];
      },
      async ingestSeriesAsync({ seriesId }) {
        if (seriesId === "bis" && failures++ !== 5) {
          throw new Error("Provider HTTP 503: stats.bis.org");
        }

        return { rowsFetched: 1, rowsInserted: 1 };
      },
    },
    { now: () => new Date(now) },
  );

  for (let i = 0; i < 5; i++) {
    await tick("bis");
  }

  expect(await tick("bis")).toBe(0);

  expect(failures).toBe(5);

  expect(await tick("fred")).toBe(1);

  now += 900_000;

  expect(await tick("bis")).toBe(1);

  await tick("bis");

  expect(await tick("bis")).toBe(1);
});
