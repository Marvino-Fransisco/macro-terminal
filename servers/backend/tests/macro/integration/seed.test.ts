import { afterAll, beforeAll, expect, test } from "bun:test";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import type { MacroDataProvider } from "@/modules/macro/application/common/contracts/outbound/macro-data-provider";
import { BLS_CATALOG } from "@/modules/macro/domain/indicators/constants/bls-catalog";
import { US_CATALOG } from "@/modules/macro/domain/indicators/constants/us-catalog";
import { WORLD_BANK_CATALOG } from "@/modules/macro/domain/indicators/constants/world-bank-catalog";
import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { marketSources } from "./market-sources";
import { createDrizzleUnitOfWork } from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { createCountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { createName } from "@/shared-kernel/domain/value-objects/name";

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

test.skipIf(!url)("seeding stores references and series, and can run again", async () => {
  const provider: MacroDataProvider = {
    fetchObservationsAsync: async () => [],
    fetchSeriesMetadataAsync: async (id) => ({
      id,
      title: id,
      unit: "Index",
      frequency: "monthly",
      seasonalAdjustment: "sa",
      notes: "",
      lastUpdated: null,
      releaseId: null,
    }),
  };

  let usName = "United States";

  const countrySource = {
    fetchCountriesAsync: async () => [
      {
        iso3: createCountryIso3("USA"),
        iso2: createCountryIso2("US"),
        name: createName(usName),
        currency: null,
        region: "North America",
        isAggregate: false,
      },
    ],
  };

  const macro = composeMacroModule(
    db,
    { ...marketSources, resolve: () => provider, countrySource },
    { now: () => new Date("2026-01-01") },
  );

  const rollback = new Error("test rollback");

  const work = createDrizzleUnitOfWork(db).runAsync(async () => {
    await expect(macro.seedUsSeriesAsync()).rejects.toThrow("Macro.Indicator.NotSeeded");

    for (const name of ["United States", "Renamed"]) {
      usName = name;
      await macro.seedReferencesAsync();
      expect(await macro.seedUsSeriesAsync()).toBe(US_CATALOG.length);
      expect(await macro.seedBlsSeriesAsync()).toBe(BLS_CATALOG.length);
      expect(await macro.seedWorldBankSeriesAsync()).toBe(WORLD_BANK_CATALOG.length);
    }

    const countries = await macro.listCountriesAsync();

    expect(countries.map((country) => String(country.name))).toEqual(["Renamed"]);

    expect((await macro.getCoverageAsync()).length).toBe(
      US_CATALOG.length + BLS_CATALOG.length + WORLD_BANK_CATALOG.length,
    );

    throw rollback;
  });

  await expect(work).rejects.toBe(rollback);
});
