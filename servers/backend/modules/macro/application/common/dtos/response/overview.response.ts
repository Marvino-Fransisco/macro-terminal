import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { ReleaseEvent } from "../../../../domain/release-events/release-event.entity";
import type { Series } from "../../../../domain/series/series.entity";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import type { Point } from "../../../../domain/shared/value-objects/point";
import type { AttributionResponse } from "./attribution.response";

export type OverviewIndicatorResponse = Pick<Series, "provider" | "frequency" | "unit" | "methodology"> & {
  indicator: IndicatorCode;
  latest: Point;
  previous: Point | null;
  change: number | null;
  nextRelease: ReleaseEvent | null;
}

export type OverviewResponse = {
  country: CountryIso3;
  indicators: OverviewIndicatorResponse[];
  attributions: AttributionResponse[];
}
