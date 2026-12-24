import { afterAll, beforeAll, expect, test } from "bun:test";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { createHttpRouter } from "@/hosts/api/http.router";
import { createIndicatorCode } from "@/modules/macro/domain/indicators/value-objects/indicator-code";
import { createPriority } from "@/modules/macro/domain/series/value-objects/priority";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import { countriesTable } from "@/modules/macro/infrastructure/postgresql/countries/configurations/country.schema";
import { indicatorsTable } from "@/modules/macro/infrastructure/postgresql/indicators/configurations/indicator.schema";
import { seriesTable } from "@/modules/macro/infrastructure/postgresql/series/configurations/series.schema";
import { createDenyAllAccessChecker } from "@/platform/http/deny-all-access-checker";
import { createLocalAccessChecker } from "@/platform/http/local-access-checker";
import {
  createDrizzleUnitOfWork,
  getConnection,
} from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { createCountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { createName } from "@/shared-kernel/domain/value-objects/name";
import { createMacroStore } from "./macro-store";
import { otherModules } from "./other-modules";

const url = process.env.TEST_DATABASE_URL;
const now = new Date("2026-12-19T12:00:00Z");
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

const SERIES = [
  {
    iso3: "USA",
    code: "CENTRAL_BANK_RATE",
    provider: "bis" as const,
    priority: 1,
    points: [createPoint("2026-01-01", 4), createPoint("2026-12-15", 5)],
  },
  {
    iso3: "EMU",
    code: "CENTRAL_BANK_RATE",
    provider: "bis" as const,
    priority: 1,
    points: [createPoint("2026-01-01", 3), createPoint("2026-12-15", 3)],
  },
  {
    iso3: "USA",
    code: "UNEMPLOYMENT_RATE",
    provider: "worldbank" as const,
    priority: 3,
    points: [createPoint("2026-01-01", 9)],
  },
  {
    iso3: "USA",
    code: "UNEMPLOYMENT_RATE",
    provider: "bls" as const,
    priority: 2,
    points: [createPoint("2026-11-01", 4)],
  },
  {
    iso3: "USA",
    code: "YIELD_10Y",
    provider: "treasury" as const,
    priority: 2,
    points: [createPoint("2025-12-01", 4.2), createPoint("2026-12-18", 5)],
  },
];

async function seedAsync() {
  const tx = getConnection(db);
  const { log } = createMacroStore(db);

  const countries = await tx
    .insert(countriesTable)
    .values(
      [
        ["USA", "US", "United States"],
        ["EMU", "XC", "Euro area"],
        ["DEU", "DE", "Germany"],
      ].map(([iso3, iso2, name]) => ({
        iso3: createCountryIso3(iso3!),
        iso2: createCountryIso2(iso2!),
        name: createName(name!),
        region: "Test",
        isAggregate: false,
      })),
    )
    .returning();

  const indicators = await tx
    .insert(indicatorsTable)
    .values(
      ["CENTRAL_BANK_RATE", "UNEMPLOYMENT_RATE", "YIELD_10Y"].map((code) => ({
        code: createIndicatorCode(code),
        name: createName(code),
        category: "rates" as const,
        unit: "%",
        frequency: "daily" as const,
        seasonalAdjustment: "unknown" as const,
        description: "Test",
      })),
    )
    .returning();

  for (const { iso3, code, provider, priority, points } of SERIES) {
    const [series] = await tx
      .insert(seriesTable)
      .values({
        countryId: countries.find((item) => item.iso3 === iso3)!.id,
        indicatorId: indicators.find((item) => item.code === code)!.id,
        provider,
        priority: createPriority(priority),
        providerSeriesId: `${iso3}-${code}-${provider}`,
        frequency: "daily",
        unit: "%",
        seasonalAdjustment: "unknown",
        nextPollAt: now,
      })
      .returning();

    await log.completeAsync({
      runId: await log.startAsync(series!.id),
      series: series!,
      points,
      now,
      nextPollAt: new Date("2027-01-01"),
    });
  }
}

test.skipIf(!url)(
  "a pair uses the euro area rate and the best source of each country",
  async () => {
    const rollback = new Error("test rollback");

    const work = createDrizzleUnitOfWork(db).runAsync(async () => {
      await seedAsync();

      const macro = createMacroStore(db).module(undefined, () => now);
      const pair = await macro.getCurrencyPairAsync({ base: "USA", quote: "DEU" });
      const rowOf = (key: string) => pair.rows.find((row) => row.key === key);

      expect(pair.rateGap).toBe(2);
      expect(pair.quote.currency).toBe("EUR");
      expect(rowOf("rate-change")?.base?.value).toBe(1);
      expect(rowOf("unemployment")?.base?.value).toBe(4);
      expect(pair.verdict.edge).toBe("unknown");

      const board = await macro.getCurrencyBoardAsync();

      expect(board.currencies.map(({ iso3 }) => iso3).sort()).toEqual(["EMU", "USA"]);

      const curve = await macro.getYieldCurveAsync("USA");

      expect(curve.lines.map(({ asOf }) => asOf)).toEqual([
        "2026-12-18",
        "2025-12-01",
        "2025-12-01",
      ]);

      const indicators = (await macro.getIndicatorBoardAsync("USA")).flatMap(
        (group) => group.indicators,
      );

      expect(indicators.find(({ code }) => code === "UNEMPLOYMENT_RATE")).toMatchObject({
        latest: { periodDate: "2026-11-01", value: 4 },
      });

      const stance = await macro.getPolicyStanceAsync();

      expect(stance.rate.latest?.value).toBe(5);
      expect(stance.nextMeeting).toBe(createPeriodDate("2027-01-27"));
      expect(stance.gauge.score).toBeNull();
      expect(stance.gauge.parts[0]).toMatchObject({ vote: 1, point: { value: 1 } });

      const { releases } = await macro.getReleaseReactionsAsync();

      expect(releases.map(({ code, reaction }) => [code, reaction])).toEqual([
        ["cpi", null],
        ["jobs", null],
        ["fomc", null],
      ]);

      expect(await macro.getSectorPlaybookAsync()).toMatchObject({ current: null, regimes: [] });

      await expect(macro.getCurrencyPairAsync({ base: "USA", quote: "XXX" })).rejects.toThrow();

      const statusOf = async (checker: ReturnType<typeof createDenyAllAccessChecker>) =>
        (
          await createHttpRouter({ ...otherModules, prefix: "/api", macro, checker }).handle(
            new Request("http://localhost/api/macro/currencies"),
          )
        ).status;

      expect(await statusOf(createDenyAllAccessChecker())).toBe(401);
      expect(await statusOf(createLocalAccessChecker())).toBe(200);

      throw rollback;
    });

    await expect(work).rejects.toBe(rollback);
  },
);
