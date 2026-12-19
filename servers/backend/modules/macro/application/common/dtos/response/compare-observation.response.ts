import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type CompareObservationResponse = {
  readonly periodDate: PeriodDate;
  readonly values: Readonly<Record<string, number>>;
};
