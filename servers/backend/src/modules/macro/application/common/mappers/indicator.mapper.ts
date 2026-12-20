import type { Indicator } from "../../../domain/indicators/indicator.entity";
import type { IndicatorResponse } from "../dtos/response/indicator.response";

export function toIndicatorResponse(indicator: Indicator): IndicatorResponse {
  return { ...indicator };
}
