import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { DAY_PATTERN } from "../constants/trade";
import { TradeError } from "../errors/trade.error";

export function createTradeDay(value: string): string {
  const day = value.trim();

  if (!DAY_PATTERN.test(day) || Number.isNaN(Date.parse(day))) {
    throw new ErrorException(TradeError.invalidDay).with({ value });
  }

  return day;
}
