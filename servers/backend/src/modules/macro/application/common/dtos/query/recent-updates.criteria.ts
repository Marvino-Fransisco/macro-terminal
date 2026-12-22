import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type RecentUpdatesCriteria = {
  readonly countryIso3: string;
  readonly since: PeriodDate;
};
