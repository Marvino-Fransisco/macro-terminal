import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Series } from "../../../../domain/series/series.entity";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import type { Point } from "../../../../domain/shared/value-objects/point";
import type { AttributionResponse } from "./attribution.response";

export type GetSeriesSummaryResponse = Pick<Series, "id" | "provider" | "providerSeriesId" | "frequency" | "unit" | "seasonalAdjustment" | "methodology">;

export type GetSeriesSourceResponse = Pick<Series, "providerSeriesId" | "provider" | "unit" | "methodology"> & {
  seriesId: string;
}

export type GetSeriesResponse = {
  country: CountryIso3;
  indicator: IndicatorCode;
  feature: string | null;
  series: GetSeriesSummaryResponse | null;
  sources?: GetSeriesSourceResponse[];
  observations: Point[];
  attributions: AttributionResponse[];
}
