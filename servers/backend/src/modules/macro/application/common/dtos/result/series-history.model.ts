import type { Indicator } from "../../../../domain/indicators/indicator.entity";
import type { Observation } from "../../../../domain/observations/observation.entity";
import type { Series } from "../../../../domain/series/series.entity";

export type SeriesHistoryModel = {
  series: Series;
  indicator: Indicator;
  observations: Observation[];
};
