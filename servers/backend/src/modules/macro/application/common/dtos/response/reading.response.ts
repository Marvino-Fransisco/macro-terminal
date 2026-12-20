import type { Metric } from "../../../../domain/shared/value-objects/metric";
import type { Point } from "../../../../domain/shared/value-objects/point";

export type ReadingResponse = Metric & { latest: Point | null };
