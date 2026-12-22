import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MAX_TICKER_LENGTH, TICKER_PATTERN, TICKER_SEPARATOR } from "../constants/ticker";
import { TickerError } from "../errors/ticker.error";

export type Ticker = string & { readonly __brand: "Ticker" };

export function createTicker(value: string): Ticker {
  const normalized = value.trim().toUpperCase().replaceAll(".", "-");

  if (normalized.length > MAX_TICKER_LENGTH || !TICKER_PATTERN.test(normalized)) {
    throw new ErrorException(TickerError.invalid).with({ value });
  }

  return normalized as Ticker;
}

export const createTickers = (list: string): Ticker[] => [
  ...new Set(
    list
      .split(TICKER_SEPARATOR)
      .filter((item) => item.trim() !== "")
      .map(createTicker),
  ),
];
