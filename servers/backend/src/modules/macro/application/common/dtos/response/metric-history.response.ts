import type { Metric } from "../../../../domain/shared/value-objects/metric";
import type { Point } from "../../../../domain/shared/value-objects/point";

export type MetricHistoryResponse = { metric: Metric; observations: Point[] };
