import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import type { Frequency } from "../../../../domain/shared/enumerations/frequency";
import type { Provider } from "../../../../domain/shared/enumerations/provider";

export type CoverageRowResponse = {
  readonly countryIso3: CountryIso3;
  readonly indicatorCode: IndicatorCode;
  readonly provider: Provider;
  readonly frequency: Frequency;
  readonly latestPeriod: string | null;
  readonly periods: number;
  readonly stale: boolean;
};
