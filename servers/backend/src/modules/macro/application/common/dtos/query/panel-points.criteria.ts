import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type PanelPointsCriteria = {
  readonly codes: readonly string[];
  readonly asOf: PeriodDate;
  readonly countryIso3?: string;
};
