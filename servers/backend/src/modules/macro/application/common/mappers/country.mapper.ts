import type { Country } from "../../../domain/countries/country.entity";
import { coverageTier } from "../../../domain/countries/value-objects/coverage-tier";
import { isStale } from "../../../domain/feature-observations/value-objects/staleness";
import type { CountryCoverageResponse } from "../dtos/response/country-coverage.response";
import type { CoverageRowResponse } from "../dtos/response/coverage-row.response";
import type { CoverageRowModel } from "../dtos/result/coverage-row.model";

export function toCountryCoverageResponse(
  country: Country,
  coverage: readonly CoverageRowModel[],
): CountryCoverageResponse {
  const rows = coverage.filter((row) => row.countryIso3 === country.iso3 && row.periods > 0);

  return {
    ...country,
    coverageTier: coverageTier(rows.map((row) => row.frequency)),
    indicatorCount: new Set(rows.map((row) => row.indicatorCode)).size,
  };
}

export function toCoverageRowResponse(row: CoverageRowModel, now: Date): CoverageRowResponse {
  return { ...row, stale: isStale(row.latestPeriod, row.frequency, now) };
}
