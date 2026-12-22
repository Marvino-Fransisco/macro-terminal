import { afterAll, beforeAll, expect, test } from "bun:test";
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import z from "zod";
import { createHttpRouter } from "@/hosts/api/http.router";
import { countriesTable } from "@/modules/macro/infrastructure/postgresql/countries/configurations/country.schema";
import { indicatorsTable } from "@/modules/macro/infrastructure/postgresql/indicators/configurations/indicator.schema";
import { seriesTable } from "@/modules/macro/infrastructure/postgresql/series/configurations/series.schema";
import { createIndicatorCode } from "@/modules/macro/domain/indicators/value-objects/indicator-code";
import { createPriority } from "@/modules/macro/domain/series/value-objects/priority";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import { createDenyAllAccessChecker } from "@/platform/http/deny-all-access-checker";
import { createLocalAccessChecker } from "@/platform/http/local-access-checker";
import {
  createDrizzleUnitOfWork,
  getConnection,
} from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { createCountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { createName } from "@/shared-kernel/domain/value-objects/name";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";
import { createRecentUpdatesQuery } from "@/modules/macro/infrastructure/postgresql/series/queries/recent-updates.query";
import { createMacroStore } from "./macro-store";
import { otherModules } from "./other-modules";

const url = process.env.TEST_DATABASE_URL;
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

const terminalSchema = z.object({
  data: z.object({
    signals: z.array(
      z.object({
        reading: z.object({ code: z.string(), latest: z.object({ value: z.number() }).nullable() }),
      }),
    ),
    refresh: z.object({ total: z.number(), waiting: z.number(), isCalculating: z.boolean() }),
  }),
});

const historySchema = z.object({
  data: z.object({ observations: z.array(z.object({ value: z.number() })) }),
});

const now = new Date("2026-12-19T12:00:00Z");

async function seedUnemploymentAsync(): Promise<string> {
  const tx = getConnection(db);
  const { log } = createMacroStore(db);

  const [country] = await tx
    .insert(countriesTable)
    .values({
      iso3: createCountryIso3("TST"),
      iso2: createCountryIso2("TS"),
      name: createName("Test"),
      region: "Test",
      isAggregate: false,
    })
    .returning();

  const [indicator] = await tx
    .insert(indicatorsTable)
    .values({
      code: createIndicatorCode("UNEMPLOYMENT_RATE"),
      name: createName("Unemployment"),
      category: "labor",
      unit: "Percent",
      frequency: "monthly",
      seasonalAdjustment: "sa",
      description: "Test",
    })
    .returning();

  for (const [provider, priority, value] of [
    ["bls", 2, 5],
    ["fred", 1, 4],
  ] as const) {
    const [series] = await tx
      .insert(seriesTable)
      .values({
        countryId: country!.id,
        indicatorId: indicator!.id,
        provider,
        priority: createPriority(priority),
        providerSeriesId: provider,
        frequency: "monthly",
        unit: "Percent",
        seasonalAdjustment: "sa",
        nextPollAt: now,
      })
      .returning();

    const points = Array.from({ length: 20 }, (_, month) =>
      createPoint(new Date(Date.UTC(2025, month, 1)).toISOString().slice(0, 10), value),
    );

    const runId = await log.startAsync(series!.id);
    const polledAt = new Date(now.getTime() - 7_200_000);

    await log.completeAsync({
      runId,
      series: series!,
      points,
      now: polledAt,
      nextPollAt: new Date("2027-01-01"),
    });
  }

  return country!.id;
}

test.skipIf(!url)(
  "the terminal shows private data to the local owner only, prefers FRED and refreshes",
  async () => {
    const rollback = new Error("test rollback");

    const work = createDrizzleUnitOfWork(db).runAsync(async () => {
      const countryId = await seedUnemploymentAsync();
      const store = createMacroStore(db);
      const macro = store.module(undefined, () => now);

      const open = createHttpRouter({
        ...otherModules,
        prefix: "/api",
        macro,
        checker: createLocalAccessChecker(),
      });

      const closed = createHttpRouter({
        ...otherModules,
        prefix: "/api",
        macro,
        checker: createDenyAllAccessChecker(),
      });

      const path = "/api/macro/terminal/TST";

      expect((await closed.handle(new Request(`http://localhost${path}`))).status).toBe(401);
      expect((await open.handle(new Request(`http://example.com${path}`))).status).toBe(401);

      expect(
        (await open.handle(new Request("http://localhost/api/macro/terminal/XXX"))).status,
      ).toBe(404);

      const read = async () =>
        terminalSchema.parse(
          await (await open.handle(new Request(`http://localhost${path}`))).json(),
        ).data;

      expect((await read()).refresh).toEqual({ total: 2, waiting: 0, isCalculating: true });

      const jobs = await macro.listPendingFeatureJobsAsync(10);

      await macro.computeFeaturesAsync(jobs.find((job) => job.countryId === countryId)!);
      expect((await read()).refresh.isCalculating).toBe(false);

      const { signals } = await read();

      expect(
        signals.find(({ reading }) => reading.code === "SAHM_RULE")?.reading.latest?.value,
      ).toBe(0);

      const history = await open.handle(
        new Request(`http://localhost${path}/history?code=UNEMPLOYMENT_RATE&from=2026-01-01`),
      );

      const { observations } = historySchema.parse(await history.json()).data;

      expect(observations.map(({ value }) => value)).toEqual(Array.from({ length: 8 }, () => 4));

      const refresh = new Request(`http://localhost${path}/refresh`, { method: "POST" });

      expect(await (await open.handle(refresh)).json()).toEqual({
        data: { requested: 2, skipped: 0 },
        error: null,
      });

      expect((await read()).refresh.waiting).toBe(2);

      await getConnection(db)
        .update(seriesTable)
        .set({ lastPolledAt: now })
        .where(eq(seriesTable.provider, "fred"));

      expect(await macro.refreshSeriesAsync("TST")).toEqual({ requested: 1, skipped: 1 });

      throw rollback;
    });

    await expect(work).rejects.toBe(rollback);
  },
);

test.skipIf(!url)("recent updates name the numbers that got a value since a day", async () => {
  const rollback = new Error("test rollback");

  const work = createDrizzleUnitOfWork(db).runAsync(async () => {
    await seedUnemploymentAsync();

    const query = createRecentUpdatesQuery(db);
    const since = (day: string) => ({ countryIso3: "TST", since: createPeriodDate(day) });

    expect<unknown>(await query.executeAsync(since("2026-12-19"))).toEqual([
      { code: "UNEMPLOYMENT_RATE", updatedOn: "2026-12-19" },
    ]);

    expect(await query.executeAsync(since("2026-12-20"))).toEqual([]);

    throw rollback;
  });

  await expect(work).rejects.toBe(rollback);
});
