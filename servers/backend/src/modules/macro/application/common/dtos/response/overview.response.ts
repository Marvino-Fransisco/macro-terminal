import type { OverviewIndicatorResponse } from "./overview-indicator.response";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { AttributionResponse } from "./attribution.response";

export type OverviewResponse = {
  country: CountryIso3;
  indicators: OverviewIndicatorResponse[];
  attributions: AttributionResponse[];
};
