import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type RecentUpdateModel = {
  readonly code: string;
  readonly updatedOn: PeriodDate;
};
