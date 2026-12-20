import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import {
  createCountryIso3,
  type CountryIso3,
} from "@/shared-kernel/domain/value-objects/country-iso3";
import { MAX_COMPARED_COUNTRIES, MIN_COMPARED_COUNTRIES } from "../constants/comparison";
import { SeriesError } from "../errors/series.error";
import type { Series } from "../series.entity";

export type ComparableSeries = Pick<Series, "frequency" | "unit" | "seasonalAdjustment">;

export function createComparedCountries(codes: readonly string[]): CountryIso3[] {
  const countries = [...new Set(codes.map(createCountryIso3))];

  if (countries.length < MIN_COMPARED_COUNTRIES || countries.length > MAX_COMPARED_COUNTRIES) {
    throw new ErrorException(SeriesError.tooFewOrManyCountries);
  }

  return countries;
}

export function requireComparable(series: readonly ComparableSeries[]): void {
  const [reference, ...others] = series;

  const matches = (other: ComparableSeries) =>
    other.frequency === reference?.frequency &&
    other.unit === reference.unit &&
    other.seasonalAdjustment === reference.seasonalAdjustment;

  if (!others.every(matches)) {
    throw new ErrorException(SeriesError.mismatchedComparison);
  }
}
