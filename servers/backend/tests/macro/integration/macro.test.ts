import { afterAll, beforeAll, expect, test } from "bun:test";
import postgres from "postgres";
import z from "zod";
import { drizzle } from "drizzle-orm/postgres-js";
import { eq } from "drizzle-orm";
import {
  createDrizzleUnitOfWork,
  getConnection,
} from "@/platform/persistence/drizzle-unit-of-work";
import { countriesTable } from "@/modules/macro/infrastructure/postgresql/countries/configurations/country.schema";
import { featureJobsTable } from "@/modules/macro/infrastructure/postgresql/configurations/feature-job.schema";
import { featureObservationsTable } from "@/modules/macro/infrastructure/postgresql/feature-observations/configurations/feature-observation.schema";
import { indicatorsTable } from "@/modules/macro/infrastructure/postgresql/indicators/configurations/indicator.schema";
import { ingestionRunsTable } from "@/modules/macro/infrastructure/postgresql/configurations/ingestion-run.schema";
import { seriesTable } from "@/modules/macro/infrastructure/postgresql/series/configurations/series.schema";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import type { Series } from "@/modules/macro/domain/series/series.entity";
import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { createCountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import { createName } from "@/shared-kernel/domain/value-objects/name";
import { createFeatureCode } from "@/modules/macro/domain/feature-observations/value-objects/feature-code";
import { createIndicatorCode } from "@/modules/macro/domain/indicators/value-objects/indicator-code";
import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";
import { createPoint } from "@/modules/macro/domain/shared/value-objects/point";
import { createPriority } from "@/modules/macro/domain/series/value-objects/priority";
import {
  createReleaseEvent,
  type ReleaseEventInput,
} from "@/modules/macro/domain/release-events/release-event.entity";
import type { MacroDataProvider } from "@/modules/macro/application/common/contracts/outbound/macro-data-provider";
import { createMacroStore, type MacroStore } from "./macro-store";
import { otherModules } from "./other-modules";
import { createDenyAllAccessChecker } from "@/platform/http/deny-all-access-checker";
import { createHttpRouter } from "@/hosts/api/http.router";

const API_PREFIX = "/api/v1";
const url = process.env.TEST_DATABASE_URL;
let client: ReturnType<typeof postgres>;
let db: Database;
const integration = test.skipIf(!url);

const unexpected = async (): Promise<never> => {
  throw new Error("Not expected in this test");
};

const releaseSource = (events: ReleaseEventInput[]): MacroDataProvider => ({
  fetchObservationsAsync: unexpected,
  fetchSeriesMetadataAsync: unexpected,
  fetchReleaseEventsAsync: async () => events,
});

const pendingJobsOfAsync = async (repository: MacroStore, countryId: string) =>
  (await repository.pendingJobs.executeAsync({ limit: 1000 })).filter(
    (pending) => pending.countryId === countryId,
  );

beforeAll(() => {
  if (!url) {
    return;
  }

  client = postgres(url, { prepare: false });
  db = drizzle({ client });
});

afterAll(async () => {
  if (client) {
    await client.end();
  }
});

async function scenario(run: (repository: MacroStore, series: Series) => Promise<void>) {
  const rollback = new Error("test rollback");

  try {
    await createDrizzleUnitOfWork(db).runAsync(async () => {
      const tx = getConnection(db);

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
          code: createIndicatorCode("TEST_INDEX"),
          name: createName("Test Index"),
          category: "growth",
          unit: "Index",
          frequency: "monthly",
          seasonalAdjustment: "sa",
          description: "Test",
        })
        .returning();

      if (!country || !indicator) {
        throw new Error("Missing fixture");
      }

      const [series] = await tx
        .insert(seriesTable)
        .values({
          countryId: country.id,
          indicatorId: indicator.id,
          provider: "fred",
          providerSeriesId: "TEST",
          frequency: "monthly",
          unit: "Index",
          seasonalAdjustment: "sa",
          nextPollAt: new Date("2020-01-01"),
        })
        .returning();

      if (!series) {
        throw new Error("Missing fixture");
      }

      await run(createMacroStore(db), series);

      throw rollback;
    });
  } catch (error) {
    if (error !== rollback) {
      throw error;
    }
  }
}

integration(
  "append-only revisions, idempotency, point-in-time reads and same-day conflict rollback",
  async () => {
    await scenario(async (repository, series) => {
      let value = 100;
      let now = new Date("2024-02-01T12:00:00Z");

      const ingesting = repository.module(
        () => ({
          async fetchObservationsAsync() {
            return [{ periodDate: createPeriodDate("2024-01-01"), value }];
          },
          async fetchSeriesMetadataAsync() {
            throw new Error("unused");
          },
        }),
        () => now,
      );

      expect((await ingesting.ingestSeriesAsync({ seriesId: series.id })).rowsInserted).toBe(1);
      expect((await ingesting.ingestSeriesAsync({ seriesId: series.id })).rowsInserted).toBe(0);
      now = new Date("2024-02-02T12:00:00Z");
      value = 102;
      expect((await ingesting.ingestSeriesAsync({ seriesId: series.id })).rowsInserted).toBe(1);
      expect((await repository.vintages.executeAsync({ seriesId: series.id })).length).toBe(2);

      expect(
        (await repository.history.executeAsync({
          countryId: series.countryId,
          indicatorId: series.indicatorId,
          asOf: createPeriodDate("2024-02-01"),
          publicOnly: false,
        }))!.observations[0]!.value,
      ).toBe(100);

      expect(
        (await repository.history.executeAsync({
          countryId: series.countryId,
          indicatorId: series.indicatorId,
          publicOnly: false,
        }))!.observations[0]!.value,
      ).toBe(102);

      value = 103;

      await expect(ingesting.ingestSeriesAsync({ seriesId: series.id })).rejects.toThrow(
        "Conflicting same-day revision",
      );

      expect((await repository.vintages.executeAsync({ seriesId: series.id })).length).toBe(2);

      const failures = await getConnection(db)
        .select()
        .from(ingestionRunsTable)
        .where(eq(ingestionRunsTable.seriesId, series.id));

      expect(failures.filter((r) => r.status === "failed").length).toBe(1);
    });
  },
);

integration(
  "routes fail closed, validate input and preserve transform warmup outside requested range",
  async () => {
    await scenario(async (repository, series) => {
      const points = Array.from({ length: 13 }, (_, i) =>
        createPoint(
          new Date(Date.UTC(2020, i, 1)).toISOString().slice(0, 10),
          i === 12 ? 110 : 100,
        ),
      );

      const run = await repository.log.startAsync(series.id);

      await repository.log.completeAsync({
        runId: run,
        series,
        points,
        now: new Date("2022-01-01"),
        nextPollAt: new Date("2022-02-01"),
      });

      const app = createHttpRouter({
        ...otherModules,

        prefix: API_PREFIX,
        macro: repository.module(),
        checker: createDenyAllAccessChecker(),
      });

      const request = (path: string) =>
        app.handle(new Request(`http://localhost${API_PREFIX}/macro${path}`));

      expect((await request("/series/TST/TEST_INDEX")).status).toBe(404);

      await getConnection(db)
        .update(seriesTable)
        .set({ redistributable: true })
        .where(eq(seriesTable.id, series.id));

      const response = await request("/series/TST/TEST_INDEX?from=2021-01-01&feature=yoy");

      expect(response.status).toBe(200);

      const { data: result } = z
        .object({ data: z.object({ observations: z.array(z.object({ value: z.number() })) }) })
        .parse(await response.json());

      expect(result.observations.length).toBe(1);
      expect(result.observations[0]!.value).toBeCloseTo(10);
      expect((await request("/series/TST/TEST_INDEX?from=bad")).status).toBe(400);

      expect((await request("/series/TST/TEST_INDEX?from=2022-01-01&to=2020-01-01")).status).toBe(
        400,
      );

      expect((await request("/series/TST/TEST_INDEX?feature=bad")).status).toBe(400);
      expect((await request("/compare?indicator=TEST_INDEX&countries=TST")).status).toBe(400);

      expect((await request("/calendar?from=2024-01-01&to=2024-02-01&country=TST")).status).toBe(
        200,
      );

      const { data: overview } = z
        .object({ data: z.object({ indicators: z.array(z.object({ change: z.number() })) }) })
        .parse(await (await request("/overview/TST")).json());

      expect(overview.indicators[0]!.change).toBe(10);

      const { data: countries } = z
        .object({ data: z.array(z.object({ iso3: z.string(), coverageTier: z.number() })) })
        .parse(await (await request("/countries")).json());

      expect(countries.find((c) => c.iso3 === "TST")!.coverageTier).toBe(1);
    });
  },
);

integration("provider priority falls back only when preferred series has no data", async () => {
  await scenario(async (repository, preferred) => {
    const series = preferred;

    const [fallback] = await getConnection(db)
      .insert(seriesTable)
      .values({
        countryId: series.countryId,
        indicatorId: series.indicatorId,
        provider: "worldbank",
        providerSeriesId: "TST:TEST",
        priority: createPriority(2),
        frequency: "monthly",
        unit: "Index",
        seasonalAdjustment: "sa",
        redistributable: true,
      })
      .returning();

    if (!fallback) {
      throw new Error("Missing fallback");
    }

    const run = await repository.log.startAsync(fallback.id);

    await repository.log.completeAsync({
      runId: run,
      series: fallback,
      points: [createPoint("2024-01-01", 2)],
      now: new Date("2024-02-01"),
      nextPollAt: new Date("2024-03-01"),
    });

    expect(
      (await repository.history.executeAsync({
        countryId: series.countryId,
        indicatorId: series.indicatorId,
        publicOnly: false,
      }))!.series.id,
    ).toBe(fallback.id);

    const preferredRun = await repository.log.startAsync(preferred.id);

    await repository.log.completeAsync({
      runId: preferredRun,
      series: preferred,
      points: [createPoint("2024-01-01", 1)],
      now: new Date("2024-02-01"),
      nextPollAt: new Date("2024-03-01"),
    });

    expect(
      (await repository.history.executeAsync({
        countryId: series.countryId,
        indicatorId: series.indicatorId,
        publicOnly: false,
      }))!.series.id,
    ).toBe(preferred.id);

    expect(
      (await repository.history.executeAsync({
        countryId: series.countryId,
        indicatorId: series.indicatorId,
        publicOnly: true,
      }))!.series.id,
    ).toBe(fallback.id);
  });
});

integration(
  "feature jobs persist recomputation, reject stale job results and enforce source permissions",
  async () => {
    await scenario(async (repository, series) => {
      const run = await repository.log.startAsync(series.id);

      await repository.log.completeAsync({
        runId: run,
        series,
        points: [createPoint("2024-01-01", 1), createPoint("2024-02-01", 2)],
        now: new Date("2024-03-01"),
        nextPollAt: new Date("2024-04-01"),
      });

      const [job] = await pendingJobsOfAsync(repository, series.countryId);

      if (!job) {
        throw new Error("Missing job");
      }

      expect(
        await repository
          .module()
          .computeFeaturesAsync({ countryId: series.countryId, requestedAt: job.requestedAt }),
      ).toBeGreaterThan(0);

      expect((await pendingJobsOfAsync(repository, series.countryId)).length).toBe(0);

      const saved = await repository.featureHistory.executeAsync({
        countryId: series.countryId,
        code: createFeatureCode("TEST_INDEX:yoy"),
      });

      expect(saved.length).toBe(0);

      const nextToken = new Date("2024-03-02");

      await getConnection(db)
        .insert(featureJobsTable)
        .values({ countryId: series.countryId, requestedAt: nextToken });

      await repository.features.saveAsync({
        now: new Date(),
        countryId: series.countryId,
        features: [],
        requestedAt: job.requestedAt,
      });

      expect((await pendingJobsOfAsync(repository, series.countryId)).length).toBe(1);

      const feature = {
        countryId: series.countryId,
        featureCode: createFeatureCode("SPREAD_10Y_2Y"),
        periodDate: createPeriodDate("2024-01-01"),
        value: 1,
        sourceSeriesIds: [series.id],
        computedAt: new Date(),
      };

      await repository.features.saveAsync({
        now: new Date(),
        countryId: series.countryId,
        features: [feature],
        requestedAt: nextToken,
      });

      const useCases = repository.module();

      await expect(
        useCases.getSeriesAsync({ country: "TST", indicator: "SPREAD_10Y_2Y" }),
      ).rejects.toThrow("Macro.Series.NotFound");

      await getConnection(db)
        .update(seriesTable)
        .set({ redistributable: true })
        .where(eq(seriesTable.id, series.id));

      expect(
        (await useCases.getSeriesAsync({ country: "TST", indicator: "SPREAD_10Y_2Y" })).observations
          .length,
      ).toBe(1);

      await repository.features.saveAsync({
        now: new Date(),
        countryId: series.countryId,
        features: [],
        requestedAt: nextToken,
      });

      expect(
        (
          await repository.featureHistory.executeAsync({
            countryId: series.countryId,
            code: createFeatureCode("SPREAD_10Y_2Y"),
          })
        ).length,
      ).toBe(1);
    });
  },
);

integration("leases only series belonging to the requested provider", async () => {
  await scenario(async (repository, series) => {
    const now = new Date("2024-01-01");
    const until = new Date("2024-01-01T00:30:00Z");

    const bis = await repository.series.getDueAsync(now, until, 1, "bis");

    expect(bis).toHaveLength(0);

    expect(await repository.series.getDueAsync(now, until, 1, "fred")).toMatchObject([
      { id: series.id },
    ]);
  });
});

integration("due-series leasing and repeated failure reporting", async () => {
  await scenario(async (repository, series) => {
    expect(
      (
        await repository.series.getDueAsync(
          new Date("2024-01-01"),
          new Date("2024-01-01T00:30:00Z"),
          10,
        )
      ).some((s) => s.id === series.id),
    ).toBe(true);

    expect(
      (
        await repository.series.getDueAsync(
          new Date("2024-01-01"),
          new Date("2024-01-01T00:30:00Z"),
          10,
        )
      ).length,
    ).toBe(0);

    for (let i = 0; i < 3; i++) {
      const run = await repository.log.startAsync(series.id);

      await repository.log.failAsync({
        runId: run,
        seriesId: series.id,
        error: "Provider unavailable",
        now: new Date(),
        nextPollAt: new Date("2024-02-01"),
      });
    }

    expect((await repository.failures.executeAsync())[0]!.consecutiveFailures).toBe(3);

    expect(
      (await repository.coverage.executeAsync({ publicOnly: false })).find(
        (row) => row.countryIso3 === "TST" && row.indicatorCode === "TEST_INDEX",
      )!.periods,
    ).toBe(0);
  });
});

integration(
  "release mapping filters calendars, updates overview and accelerates polling",
  async () => {
    await scenario(async (repository, series) => {
      const releaseId = "test-release";
      const today = new Date().toISOString().slice(0, 10);
      const tomorrow = new Date(Date.now() + 86400_000).toISOString().slice(0, 10);

      const [mapped] = await getConnection(db)
        .update(seriesTable)
        .set({ providerReleaseId: releaseId, nextPollAt: new Date(Date.now() + 30 * 86400_000) })
        .where(eq(seriesTable.id, series.id))
        .returning();

      if (!mapped) {
        throw new Error("Missing mapped series");
      }

      const event = {
        provider: "fred" as const,
        releaseId,
        releaseName: "Test release",
        scheduledDate: createPeriodDate(tomorrow),
        publishedAt: null,
      };

      const macro = repository.module(() => releaseSource([event]));

      expect(await macro.importReleaseEventsAsync("fred", { from: today, to: tomorrow })).toBe(1);

      const accelerated = (await repository.series.getByIdAsync(series.id))!;

      expect(accelerated).toEqual({
        ...mapped,
        nextPollAt: new Date(tomorrow),
        updatedAt: accelerated.updatedAt,
      });

      await getConnection(db)
        .update(seriesTable)
        .set({ nextPollAt: mapped.nextPollAt })
        .where(eq(seriesTable.id, series.id));

      await macro.importReleaseEventsAsync("fred", { from: today, to: tomorrow });

      expect((await repository.series.getByIdAsync(series.id))!.nextPollAt).toEqual(
        mapped.nextPollAt,
      );

      await getConnection(db)
        .update(seriesTable)
        .set({ nextPollAt: accelerated.nextPollAt })
        .where(eq(seriesTable.id, series.id));

      expect(
        (await repository.series.getByIdAsync(series.id))!.nextPollAt.toISOString().slice(0, 10),
      ).toBe(tomorrow);

      const releasesOfAsync = (countryId: string) =>
        repository.calendar.executeAsync({
          from: createPeriodDate(today),
          to: createPeriodDate(tomorrow),
          countryId,
        });

      expect(
        (
          await repository.calendar.executeAsync({
            from: createPeriodDate(today),
            to: createPeriodDate(tomorrow),
          })
        ).filter((r) => r.releaseId === releaseId).length,
      ).toBe(1);

      expect((await releasesOfAsync(series.countryId)).length).toBe(0);

      await getConnection(db)
        .update(seriesTable)
        .set({ redistributable: true })
        .where(eq(seriesTable.id, series.id));

      expect((await releasesOfAsync(series.countryId)).length).toBe(1);
      expect((await releasesOfAsync(crypto.randomUUID())).length).toBe(0);

      const run = await repository.log.startAsync(series.id);
      const now = new Date(`${tomorrow}T12:00:00Z`);

      await repository.log.completeAsync({
        runId: run,
        series: mapped,
        points: [createPoint(today, 1)],
        now,
        nextPollAt: new Date(now.getTime() + 24 * 3600_000),
      });

      expect((await repository.series.getByIdAsync(series.id))!.nextPollAt.getTime()).toBe(
        now.getTime() + 3600_000,
      );

      const overview = await repository.module().getOverviewAsync("TST");

      expect(overview.indicators[0]!.nextRelease?.releaseId).toBe(releaseId);
    });
  },
);

integration(
  "comparison aligns common periods, flags mixed providers and rejects incompatible units",
  async () => {
    await scenario(async (repository, series) => {
      const [otherCountry] = await getConnection(db)
        .insert(countriesTable)
        .values({
          iso3: createCountryIso3("TSU"),
          iso2: createCountryIso2("TU"),
          name: createName("Other test"),
          region: "Test",
          isAggregate: false,
        })
        .returning();

      const [other] = await getConnection(db)
        .insert(seriesTable)
        .values({
          countryId: otherCountry!.id,
          indicatorId: series.indicatorId,
          provider: "worldbank",
          providerSeriesId: "TSU:TEST",
          frequency: "monthly",
          unit: "Index",
          seasonalAdjustment: "sa",
          redistributable: true,
        })
        .returning();

      if (!other) {
        throw new Error("Missing comparison series");
      }

      await getConnection(db)
        .update(seriesTable)
        .set({ redistributable: true })
        .where(eq(seriesTable.id, series.id));

      for (const input of [series, other]) {
        const run = await repository.log.startAsync(input.id);

        await repository.log.completeAsync({
          runId: run,
          series: input,
          points: [createPoint("2024-01-01", input.id === series.id ? 1 : 2)],
          now: new Date("2024-02-01"),
          nextPollAt: new Date("2024-03-01"),
        });
      }

      const macro = repository.module();

      const result = await macro.compareSeriesAsync({
        indicator: "TEST_INDEX",
        countries: ["TST", "TSU"],
      });

      expect(result!.mixedProviders).toBe(true);
      expect(result!.observations[0]!.values).toEqual({ TST: 1, TSU: 2 });
      expect(result!.crossSection!.countries.map((c) => c.rank)).toEqual([2, 1]);
      expect(result!.attributions.map((a) => a.provider)).toEqual(["fred", "worldbank"]);

      await getConnection(db)
        .update(seriesTable)
        .set({ unit: "USD" })
        .where(eq(seriesTable.id, other.id));

      await expect(
        macro.compareSeriesAsync({ indicator: "TEST_INDEX", countries: ["TST", "TSU"] }),
      ).rejects.toThrow("matching frequency, unit");
    });
  },
);

function assertEntityMetadata(entity: BaseEntity) {
  expect(entity.id).toMatch(/^[0-9a-f-]{36}$/);
  expect(entity.createdAt).toBeInstanceOf(Date);
  expect(entity.updatedAt).toBeInstanceOf(Date);
  expect(Number.isFinite(entity.createdAt.getTime())).toBe(true);
  expect(Number.isFinite(entity.updatedAt.getTime())).toBe(true);
  expect(entity.deletedAt).toBeNull();
}

integration(
  "all macro entities persist shared metadata without changing revision identity",
  async () => {
    await scenario(async (repository, series) => {
      const now = new Date("2024-03-01");
      const points = [createPoint("2024-01-01", 1)];
      const run = await repository.log.startAsync(series.id);

      await repository.log.completeAsync({ runId: run, series, points, now, nextPollAt: now });

      const country = (await repository.countries.executeAsync()).find(
        (row) => row.iso3 === "TST",
      )!;

      const indicator = (await repository.indicators.executeAsync({})).find(
        (row) => row.code === "TEST_INDEX",
      )!;

      const storedSeries = (await repository.series.getByIdAsync(series.id))!;
      const observation = (await repository.vintages.executeAsync({ seriesId: series.id }))[0]!;

      await repository.releases.addAsync([
        createReleaseEvent(
          crypto.randomUUID(),
          {
            provider: "fred",
            releaseId: "metadata-test",
            releaseName: "Metadata",
            scheduledDate: createPeriodDate("2024-04-01"),
            publishedAt: null,
          },
          new Date(),
        ),
      ]);

      const release = (
        await repository.calendar.executeAsync({
          from: createPeriodDate("2024-04-01"),
          to: createPeriodDate("2024-04-01"),
        })
      ).find((row) => row.releaseId === "metadata-test")!;

      const job = (await repository.pendingJobs.executeAsync({ limit: 1000 })).find(
        (row) => row.countryId === series.countryId,
      )!;

      await repository.features.saveAsync({
        now: new Date(),
        countryId: series.countryId,
        features: [
          {
            countryId: series.countryId,
            featureCode: createFeatureCode("TEST_FEATURE"),
            periodDate: createPeriodDate("2024-01-01"),
            value: 1,
            sourceSeriesIds: [series.id],
            computedAt: now,
          },
        ],
        requestedAt: job.requestedAt,
      });

      const feature = (
        await repository.featureHistory.executeAsync({
          countryId: series.countryId,
          code: createFeatureCode("TEST_FEATURE"),
        })
      )[0]!;

      for (const entity of [country, indicator, storedSeries, observation, release, feature]) {
        assertEntityMetadata(entity);
      }

      expect(storedSeries.updatedAt.getTime()).toBe(now.getTime());

      const repeatRun = await repository.log.startAsync(series.id);

      expect(
        await repository.log.completeAsync({
          runId: repeatRun,
          series,
          points,
          now,
          nextPollAt: now,
        }),
      ).toBe(0);

      expect((await repository.vintages.executeAsync({ seriesId: series.id }))[0]!.id).toBe(
        observation.id,
      );
    });
  },
);

integration(
  "feature recomputation preserves entity identity and creation time while removing obsolete rows",
  async () => {
    await scenario(async (repository, series) => {
      const firstToken = new Date("2024-03-01");

      await getConnection(db)
        .insert(featureJobsTable)
        .values({ countryId: series.countryId, requestedAt: firstToken });

      const feature = {
        countryId: series.countryId,
        featureCode: createFeatureCode("RETAINED"),
        periodDate: createPeriodDate("2024-01-01"),
        value: 1,
        sourceSeriesIds: [series.id],
        computedAt: firstToken,
      };

      await repository.features.saveAsync({
        now: new Date(),
        countryId: series.countryId,
        features: [feature, { ...feature, featureCode: createFeatureCode("OBSOLETE") }],
        requestedAt: firstToken,
      });

      const original = (
        await repository.featureHistory.executeAsync({
          countryId: series.countryId,
          code: createFeatureCode("RETAINED"),
        })
      )[0]!;

      await getConnection(db)
        .update(featureObservationsTable)
        .set({ updatedAt: new Date("2000-01-01") })
        .where(eq(featureObservationsTable.id, original.id));

      const nextToken = new Date("2024-03-02");

      await getConnection(db)
        .insert(featureJobsTable)
        .values({ countryId: series.countryId, requestedAt: nextToken });

      await repository.features.saveAsync({
        now: new Date(),
        countryId: series.countryId,
        features: [{ ...feature, value: 2, computedAt: nextToken }],
        requestedAt: nextToken,
      });

      const updated = (
        await repository.featureHistory.executeAsync({
          countryId: series.countryId,
          code: createFeatureCode("RETAINED"),
        })
      )[0]!;

      expect(updated.id).toBe(original.id);
      expect(updated.createdAt.getTime()).toBe(original.createdAt.getTime());
      expect(updated.updatedAt.getTime()).toBeGreaterThan(new Date("2000-01-01").getTime());
      expect(updated.value).toBe(2);

      expect(
        (
          await repository.featureHistory.executeAsync({
            countryId: series.countryId,
            code: createFeatureCode("OBSOLETE"),
          })
        ).length,
      ).toBe(0);
    });
  },
);

integration("same-millisecond ingestions advance feature job tokens monotonically", async () => {
  await scenario(async (repository, series) => {
    const now = new Date("2024-03-01");
    const firstRun = await repository.log.startAsync(series.id);

    await repository.log.completeAsync({
      runId: firstRun,
      series,
      points: [createPoint("2024-01-01", 1)],
      now,
      nextPollAt: now,
    });

    const firstJob = (await repository.pendingJobs.executeAsync({ limit: 1000 })).find(
      (job) => job.countryId === series.countryId,
    )!;

    const secondRun = await repository.log.startAsync(series.id);

    await repository.log.completeAsync({
      runId: secondRun,
      series,
      points: [createPoint("2024-02-01", 2)],
      now,
      nextPollAt: now,
    });

    const secondJob = (await repository.pendingJobs.executeAsync({ limit: 1000 })).find(
      (job) => job.countryId === series.countryId,
    )!;

    expect(secondJob.requestedAt.getTime()).toBeGreaterThan(firstJob.requestedAt.getTime());

    await repository.features.saveAsync({
      now: new Date(),
      countryId: series.countryId,
      features: [],
      requestedAt: firstJob.requestedAt,
    });

    expect(
      (await repository.pendingJobs.executeAsync({ limit: 1000 })).some(
        (job) => job.countryId === series.countryId,
      ),
    ).toBe(true);
  });
});
