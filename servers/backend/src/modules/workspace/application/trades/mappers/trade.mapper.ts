import { tradeReturn } from "../../../domain/trades/trade.entity";
import type { TradeResponse } from "../dtos/response/trade.response";
import type { TradeResult } from "../dtos/result/trade.result";

export const toTradeResponse = (trade: TradeResult): TradeResponse => ({
  ...trade,
  returnPercent: tradeReturn(trade.side, trade.entryPrice, trade.exitPrice),
});
