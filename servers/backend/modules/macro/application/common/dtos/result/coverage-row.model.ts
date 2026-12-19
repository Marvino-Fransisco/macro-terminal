import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Series } from "../../../../domain/series/series.entity";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";

export type CoverageRowModel = {
  countryIso3: CountryIso3;
  indicatorCode: IndicatorCode;
  provider: Series["provider"];
  frequency: Series["frequency"];
  latestPeriod: string | null;
  periods: number;
};
