import type { GetSeriesSourceResponse } from "./get-series-source.response";
import type { GetSeriesSummaryResponse } from "./get-series-summary.response";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import type { Point } from "../../../../domain/shared/value-objects/point";
import type { AttributionResponse } from "./attribution.response";

export type GetSeriesResponse = {
  country: CountryIso3;
  indicator: IndicatorCode;
  feature: string | null;
  series: GetSeriesSummaryResponse | null;
  sources?: GetSeriesSourceResponse[];
  observations: Point[];
  attributions: AttributionResponse[];
};
