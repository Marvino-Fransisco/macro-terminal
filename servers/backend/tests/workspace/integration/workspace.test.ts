import { afterAll, beforeAll, expect, test } from "bun:test";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { composeWorkspaceModule } from "@/modules/workspace/infrastructure/workspace.registration";
import { createDrizzleUnitOfWork } from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";

const url = process.env.TEST_DATABASE_URL;
const integration = test.skipIf(!url);
const now = new Date("2026-12-22T00:00:00Z");

const settings = {
  watchlist: ["AAPL", "MSFT"],
  pins: [{ kind: "gauge", reference: "fed" }],
  alerts: [{ target: "CPI_HEADLINE:yoy", direction: "above", threshold: 4, note: "Too hot" }],
  hiddenSources: ["Bank of Japan"],
  followedKeywords: ["inflation"],
  mutedKeywords: ["speech"],
};

const trade = {
  symbol: "AAPL",
  side: "long",
  quantity: 5,
  entryPrice: 200,
  enteredOn: "2026-12-01",
  conditions: {
    policyLabel: "Hawkish",
    policyScore: 91,
    weatherLabel: "Slight headwind",
    weatherScore: -11,
    regime: "Overheating",
  },
};

let client: ReturnType<typeof postgres>;
let db: Database;

beforeAll(() => {
  if (url) {
    client = postgres(url, { prepare: false });
    db = drizzle({ client });
  }
});

afterAll(async () => {
  await client?.end();
});

async function rolledBack(work: () => Promise<void>) {
  const rollback = new Error("test rollback");

  await createDrizzleUnitOfWork(db)
    .runAsync(async () => {
      await work();

      throw rollback;
    })
    .catch((error: unknown) => {
      if (error !== rollback) {
        throw error;
      }
    });
}

integration("a profile is saved per owner and read back", async () => {
  await rolledBack(async () => {
    const workspace = composeWorkspaceModule(db, { now: () => now });

    expect(await workspace.getProfileAsync({ ownerId: "one" })).toMatchObject({ watchlist: [] });

    await workspace.saveProfileAsync({ ...settings, ownerId: "one" });
    await workspace.saveProfileAsync({ ...settings, ownerId: "one", watchlist: ["NVDA"] });

    expect<unknown>(await workspace.getProfileAsync({ ownerId: "one" })).toEqual({
      ...settings,
      watchlist: ["NVDA"],
    });

    expect((await workspace.getProfileAsync({ ownerId: "two" })).watchlist).toEqual([]);
  });
});

integration("trades are opened, closed, listed and deleted by their owner only", async () => {
  await rolledBack(async () => {
    const workspace = composeWorkspaceModule(db, { now: () => now });
    const { id } = await workspace.openTradeAsync({ ...trade, ownerId: "one" });

    await expect(
      workspace.closeTradeAsync({ id, ownerId: "two", exitPrice: 220, exitedOn: "2026-12-10" }),
    ).rejects.toThrow("Workspace.Trade.NotFound");

    await workspace.closeTradeAsync({ id, ownerId: "one", exitPrice: 220, exitedOn: "2026-12-10" });

    const [listed] = await workspace.listTradesAsync({ ownerId: "one" });

    expect(listed).toMatchObject({ id, exitPrice: 220, conditions: trade.conditions });
    expect(listed?.returnPercent).toBeCloseTo(10);
    expect(await workspace.listTradesAsync({ ownerId: "two" })).toEqual([]);

    await expect(workspace.deleteTradeAsync({ id, ownerId: "two" })).rejects.toThrow(
      "Workspace.Trade.NotFound",
    );

    await workspace.deleteTradeAsync({ id, ownerId: "one" });

    expect(await workspace.listTradesAsync({ ownerId: "one" })).toEqual([]);
  });
});
