import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import type { ListIndicatorsCriteria } from "../../common/dtos/query/list-indicators.criteria";
import type { IndicatorResponse } from "../../common/dtos/response/indicator.response";
import { toIndicatorResponse } from "../../common/mappers/indicator.mapper";

export function createListIndicatorsHandler(
  listIndicators: Query<ListIndicatorsCriteria, Indicator[]>,
) {
  return {
    async handleAsync(category?: string, signal?: AbortSignal): Promise<IndicatorResponse[]> {
      const rows = await listIndicators.executeAsync({ category }, signal);

      return rows.map(toIndicatorResponse);
    },
  };
}
