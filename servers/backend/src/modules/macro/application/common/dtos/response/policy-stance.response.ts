import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";
import type { Point } from "../../../../domain/shared/value-objects/point";
import type { GaugeResponse } from "./gauge.response";
import type { ReadingResponse } from "./reading.response";

export type PolicyStanceResponse = {
  readonly gauge: GaugeResponse;
  readonly rate: ReadingResponse;
  readonly nextMeeting: PeriodDate | null;
  readonly projections: readonly Point[];
};
