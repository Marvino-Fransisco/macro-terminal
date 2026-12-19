import type { PeriodDate } from "../../shared/value-objects/period-date";

export type Vintage = {
  readonly periodDate: PeriodDate;
  readonly value: number;
  readonly realtimeStart: PeriodDate;
};
