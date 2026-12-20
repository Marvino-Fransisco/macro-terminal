import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import type { IndicatorCriteria } from "../../common/dtos/query/indicator.criteria";
import type { IndicatorResponse } from "../../common/dtos/response/indicator.response";
import { toIndicatorResponse } from "../../common/mappers/indicator.mapper";

export function createListIndicatorsHandler(indicators: Query<IndicatorCriteria, Indicator[]>) {
  return {
    async handleAsync(category?: string, signal?: AbortSignal): Promise<IndicatorResponse[]> {
      const rows = await indicators.executeAsync({ category }, signal);

      return rows.map(toIndicatorResponse);
    },
  };
}
