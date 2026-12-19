import type { Series } from "../../../../domain/series/series.entity";
import type { Point } from "../../../../domain/shared/value-objects/point";

export type CompleteRunCriteria = {
  runId: string;
  series: Series;
  points: Point[];
  now: Date;
  nextPollAt: Date;
};
