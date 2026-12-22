import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type ReleaseCalendarCriteria = {
  from: PeriodDate;
  to: PeriodDate;
  countryId?: string;
};
