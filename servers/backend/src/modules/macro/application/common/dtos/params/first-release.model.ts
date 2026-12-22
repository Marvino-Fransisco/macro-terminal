import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type FirstReleaseModel = {
  readonly periodDate: PeriodDate;
  readonly releasedOn: PeriodDate;
};
