import type { IndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";

export type FindIndicatorCriteria = {
  readonly code: IndicatorCode;
};
