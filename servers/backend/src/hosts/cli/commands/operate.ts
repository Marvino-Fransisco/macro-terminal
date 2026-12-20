import type { CliContext } from "../context";

const INDENT = 2;

export async function backfillAsync(
  { macro }: CliContext,
  [seriesId, from, to]: readonly string[],
) {
  if (!seriesId || !from || !to) {
    throw new Error("Usage: macro backfill SERIES_UUID FROM TO");
  }

  console.info(await macro.ingestSeriesAsync({ seriesId, from, to }));
}

export async function calendarAsync({ macro }: CliContext, [from, to]: readonly string[]) {
  if (!from || !to) {
    throw new Error("Usage: macro calendar FROM TO");
  }

  const count = await macro.importReleaseEventsAsync("fred", { from, to });

  console.info(`Stored ${count} FRED release events`);
}

export async function coverageAsync({ macro }: CliContext) {
  const [rows, countries, repeatedFailures] = await Promise.all([
    macro.getCoverageAsync(),
    macro.listCountriesAsync(),
    macro.listProviderFailuresAsync(),
  ]);

  const report = {
    countries: countries.map((country) => ({
      ...country,
      series: rows.filter((row) => row.countryIso3 === country.iso3),
    })),
    repeatedFailures,
  };

  console.info(JSON.stringify(report, null, INDENT));
}
