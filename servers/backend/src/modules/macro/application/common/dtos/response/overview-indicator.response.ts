import type { ReleaseEvent } from "../../../../domain/release-events/release-event.entity";
import type { Series } from "../../../../domain/series/series.entity";
import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import type { Point } from "../../../../domain/shared/value-objects/point";

export type OverviewIndicatorResponse = Pick<
  Series,
  "provider" | "frequency" | "unit" | "methodology"
> & {
  indicator: IndicatorCode;
  latest: Point;
  previous: Point | null;
  change: number | null;
  nextRelease: ReleaseEvent | null;
};
