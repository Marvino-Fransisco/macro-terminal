import type { Indicator } from "./indicator.entity";

export interface IndicatorRepository {
  addAsync(indicators: readonly Indicator[], signal?: AbortSignal): Promise<void>;
}
