import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { TRADE_SIDES, type TradeSide } from "../enumerations/trade-side";
import { TradeError } from "../errors/trade.error";

export function createTradeSide(value: string): TradeSide {
  const side = TRADE_SIDES.find((item) => item === value);

  if (!side) {
    throw new ErrorException(TradeError.invalidSide).with({ value });
  }

  return side;
}
