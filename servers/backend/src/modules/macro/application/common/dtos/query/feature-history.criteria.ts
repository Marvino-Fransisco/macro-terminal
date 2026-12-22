import type { FeatureCode } from "../../../../domain/feature-observations/value-objects/feature-code";
import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type FeatureHistoryCriteria = {
  countryId: string;
  code: FeatureCode;
  from?: PeriodDate;
  to?: PeriodDate;
};
