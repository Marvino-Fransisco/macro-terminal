import { BUY_CODE, SELL_CODE } from "../../../domain/shared/constants/insider-codes";
import {
  tradeKind,
  tradeValue,
  type InsiderTrade,
} from "../../../domain/shared/value-objects/insider-trade";
import type { InsiderTradeResponse } from "../dtos/response/insider-trade.response";

export const toInsiderTradeResponse = (trade: InsiderTrade): InsiderTradeResponse => ({
  filedOn: trade.filedOn,
  tradedOn: trade.tradedOn,
  insider: trade.insider,
  role: trade.role,
  kind: tradeKind(trade.code),
  isBuy: trade.code === BUY_CODE,
  isSell: trade.code === SELL_CODE,
  shares: trade.shares,
  price: trade.price,
  value: tradeValue(trade),
  sharesAfter: trade.sharesAfter,
});
