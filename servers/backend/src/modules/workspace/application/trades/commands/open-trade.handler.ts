import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { TradeRepository } from "../../../domain/trades/trade-repository";
import { createTrade } from "../../../domain/trades/trade.entity";
import type { OpenTradeRequest } from "../dtos/request/open-trade.request";
import type { OpenTradeResponse } from "../dtos/response/open-trade.response";

export function createOpenTradeHandler(trades: TradeRepository, clock: Clock) {
  return {
    async handleAsync(
      { ownerId, entryPrice, ...draft }: OpenTradeRequest,
      signal?: AbortSignal,
    ): Promise<OpenTradeResponse> {
      const trade = createTrade(
        crypto.randomUUID(),
        ownerId,
        { ...draft, entryLevel: entryPrice },
        clock.now(),
      );

      await trades.addAsync(trade, signal);

      return { id: trade.id };
    },
  };
}
