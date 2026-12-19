import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type HistoryCriteria = {
  countryId: string;
  indicatorId: string;
  publicOnly: boolean;
  from?: PeriodDate;
  to?: PeriodDate;
  asOf?: PeriodDate;
};
