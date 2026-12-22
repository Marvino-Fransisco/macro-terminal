import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { TradeError } from "../errors/trade.error";

export function createAmount(value: number): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new ErrorException(TradeError.invalidAmount).with({ value });
  }

  return value;
}
