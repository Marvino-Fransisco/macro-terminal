import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type CalendarCriteria = {
  from: PeriodDate;
  to: PeriodDate;
  countryId?: string;
};
