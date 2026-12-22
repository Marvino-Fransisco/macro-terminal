import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { TradeError } from "../errors/trade.error";

export type Price = number & { readonly __brand: "Price" };

export function createPrice(value: number): Price {
  if (!Number.isFinite(value) || value <= 0) {
    throw new ErrorException(TradeError.invalidAmount).with({ value });
  }

  return value as Price;
}
