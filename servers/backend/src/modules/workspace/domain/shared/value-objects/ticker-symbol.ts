import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MAX_SYMBOL_LENGTH, SYMBOL_PATTERN } from "../constants/limits";
import { TickerSymbolError } from "../errors/ticker-symbol.error";

export type TickerSymbol = string & { readonly __brand: "TickerSymbol" };

export function createTickerSymbol(value: string): TickerSymbol {
  const normalized = value.trim().toUpperCase().replaceAll(".", "-");

  if (normalized.length > MAX_SYMBOL_LENGTH || !SYMBOL_PATTERN.test(normalized)) {
    throw new ErrorException(TickerSymbolError.invalid).with({ value });
  }

  return normalized as TickerSymbol;
}
