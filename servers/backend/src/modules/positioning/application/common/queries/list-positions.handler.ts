import { POSITIONING_MARKETS } from "../constants/markets";
import type { PositionReportSource } from "../contracts/outbound/position-report-source";
import type { PositionResponse } from "../dtos/response/position.response";
import { toPositionResponse } from "../mappers/position.mapper";

export function createListPositionsHandler(source: PositionReportSource) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<PositionResponse[]> {
      const reports = await source.listReportsAsync(signal);

      return POSITIONING_MARKETS.flatMap((market) => toPositionResponse(market, reports) ?? []);
    },
  };
}
