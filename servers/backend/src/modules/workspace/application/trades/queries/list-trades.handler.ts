import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { MAX_TRADES_LISTED } from "../../../domain/trades/constants/trade";
import type { ListTradesCriteria } from "../dtos/query/list-trades.criteria";
import type { ListTradesRequest } from "../dtos/request/list-trades.request";
import type { TradeResponse } from "../dtos/response/trade.response";
import type { TradeResult } from "../dtos/result/trade.result";
import { toTradeResponse } from "../mappers/trade.mapper";

export function createListTradesHandler(listTrades: Query<ListTradesCriteria, TradeResult[]>) {
  return {
    async handleAsync(request: ListTradesRequest, signal?: AbortSignal): Promise<TradeResponse[]> {
      const trades = await listTrades.executeAsync(
        { ownerId: request.ownerId, limit: MAX_TRADES_LISTED },
        signal,
      );

      return trades.map(toTradeResponse);
    },
  };
}
