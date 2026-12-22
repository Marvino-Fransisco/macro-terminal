import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { TradeError } from "../../../domain/trades/errors/trade.error";
import type { TradeRepository } from "../../../domain/trades/trade-repository";
import type { DeleteTradeRequest } from "../dtos/request/delete-trade.request";

export function createDeleteTradeHandler(trades: TradeRepository) {
  return {
    async handleAsync(request: DeleteTradeRequest, signal?: AbortSignal): Promise<void> {
      const trade = await trades.getByIdAsync(request.id, signal);

      if (trade?.ownerId !== request.ownerId) {
        throw new ErrorException(TradeError.notFound);
      }

      await trades.removeAsync(trade, signal);
    },
  };
}
