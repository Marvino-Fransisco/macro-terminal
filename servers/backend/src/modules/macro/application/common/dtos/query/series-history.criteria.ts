import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type SeriesHistoryCriteria = {
  countryId: string;
  indicatorId: string;
  publicOnly: boolean;
  from?: PeriodDate;
  to?: PeriodDate;
  asOf?: PeriodDate;
};
