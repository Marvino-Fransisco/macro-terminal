import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Series } from "../../../../domain/series/series.entity";
import type { CrossCountryResult } from "../../../../domain/feature-observations/value-objects/cross-country-result";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";
import type { AttributionResponse } from "./attribution.response";

export type CompareSourceResponse = Pick<Series, "provider" | "methodology"> & {
  country: CountryIso3;
  seriesId: string;
}

export type CompareObservationResponse = {
  periodDate: PeriodDate;
  values: Record<string, number>;
}

export type CompareResponse = Pick<Series, "frequency" | "unit"> & {
  indicator: IndicatorCode;
  countries: CountryIso3[];
  crossSection: CrossCountryResult | null;
  mixedProviders: boolean;
  sources: CompareSourceResponse[];
  observations: CompareObservationResponse[];
  attributions: AttributionResponse[];
}
