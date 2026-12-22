import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { TradeError } from "../../../domain/trades/errors/trade.error";
import type { TradeRepository } from "../../../domain/trades/trade-repository";
import { closeTrade } from "../../../domain/trades/trade.entity";
import type { CloseTradeRequest } from "../dtos/request/close-trade.request";

export function createCloseTradeHandler(trades: TradeRepository, clock: Clock) {
  return {
    async handleAsync(request: CloseTradeRequest, signal?: AbortSignal): Promise<void> {
      const trade = await trades.getByIdAsync(request.id, signal);

      if (trade?.ownerId !== request.ownerId) {
        throw new ErrorException(TradeError.notFound);
      }

      await trades.saveAsync(
        closeTrade(trade, request.exitPrice, request.exitedOn, clock.now()),
        signal,
      );
    },
  };
}
