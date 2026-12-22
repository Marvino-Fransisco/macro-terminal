import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type MetricHistoriesCriteria = {
  readonly countryIso3: string;
  readonly codes: readonly string[];
  readonly from: PeriodDate;
};
