import { INDICATORS } from "@/modules/macro/domain/indicators/constants/indicators";
import { US_CATALOG } from "@/modules/macro/domain/indicators/constants/us-catalog";
import { WORLD_BANK_CATALOG } from "@/modules/macro/domain/indicators/constants/world-bank-catalog";
import { createPriority } from "@/modules/macro/domain/series/value-objects/priority";
import { countriesTable } from "@/modules/macro/infrastructure/postgresql/countries/configurations/country.schema";
import { indicatorsTable } from "@/modules/macro/infrastructure/postgresql/indicators/configurations/indicator.schema";
import { seriesTable } from "@/modules/macro/infrastructure/postgresql/series/configurations/series.schema";
import { requireFred, type CliContext } from "../context";

const REFERENCE_COUNTRY = "USA";
const FALLBACK_PRIORITY = 2;

async function readReferencesAsync({ macro }: CliContext) {
  const [countries, indicators] = await Promise.all([macro.listCountriesAsync(), macro.listIndicatorsAsync()]);
  if (countries.length === 0) {
    throw new Error("Run seed first");
  }
  const ids = new Map<string, string>(indicators.map((indicator) => [indicator.code, indicator.id]));
  const indicatorId = (code: string) => {
    const id = ids.get(code);
    if (!id) {
      throw new Error(`Run seed first: unknown indicator ${code}`);
    }
    return id;
  };
  return { countries, indicatorId };
}

export async function seedAsync({ db, worldbank }: CliContext) {
  const countries = await worldbank.fetchCountriesAsync();
  await db.transaction(async (tx) => {
    for (const country of countries) {
      await tx.insert(countriesTable).values(country).onConflictDoUpdate({ target: countriesTable.iso3, set: { ...country, updatedAt: new Date() } });
    }
    for (const indicator of INDICATORS) {
      await tx.insert(indicatorsTable).values(indicator).onConflictDoNothing();
    }
  });
  console.info(`Seeded ${countries.length} countries/aggregates and ${INDICATORS.length} indicators`);
}

export async function seedFredAsync(context: CliContext) {
  const fred = requireFred(context.fred);
  const { countries, indicatorId } = await readReferencesAsync(context);
  const usa = countries.find((country) => country.iso3 === REFERENCE_COUNTRY);
  if (!usa) {
    throw new Error("Run seed first");
  }
  const rows: (typeof seriesTable.$inferInsert)[] = [];
  for (const { code, fredId } of US_CATALOG) {
    const metadata = await fred.fetchSeriesMetadataAsync(fredId);
    rows.push({ indicatorId: indicatorId(code), countryId: usa.id, provider: "fred", providerSeriesId: metadata.id, frequency: metadata.frequency, unit: metadata.unit, seasonalAdjustment: metadata.seasonalAdjustment, providerLastUpdatedAt: metadata.lastUpdated, providerReleaseId: metadata.releaseId, methodology: metadata.notes, redistributable: false });
  }
  await context.db.insert(seriesTable).values(rows).onConflictDoNothing();
  console.info(`Seeded ${rows.length} metadata-validated FRED series; redistribution denied`);
}

export async function seedWorldBankAsync(context: CliContext) {
  const { countries, indicatorId } = await readReferencesAsync(context);
  const validated: { readonly code: string; readonly id: string; readonly unit: string; readonly methodology: string }[] = [];
  for (const [code, id, , unit] of WORLD_BANK_CATALOG) {
    const { notes } = await context.worldbank.fetchSeriesMetadataAsync(id);
    validated.push({ code, id, unit, methodology: notes });
  }
  await context.db.transaction(async (tx) => {
    for (const country of countries) {
      for (const { code, id, unit, methodology } of validated) {
        await tx
          .insert(seriesTable)
          .values({ indicatorId: indicatorId(code), countryId: country.id, provider: "worldbank", providerSeriesId: `${country.iso3}:${id}`, priority: createPriority(FALLBACK_PRIORITY), frequency: "annual", unit, seasonalAdjustment: "nsa", methodology, redistributable: false })
          .onConflictDoNothing();
      }
    }
  });
  console.info(`Seeded ${countries.length * validated.length} World Bank series; redistribution denied`);
}
