import { ErrorException } from "../errors/error-exception";
import { CurrencyError } from "../errors/currency.error";
import { CURRENCY_LENGTH, SUPPORTED_CURRENCIES } from "../constants/currency";

export type Currency = typeof SUPPORTED_CURRENCIES[number];

export function createCurrency(value: string): Currency {
  const normalized = value.trim().toUpperCase();

  if (normalized.length !== CURRENCY_LENGTH) {
    throw new ErrorException(CurrencyError.invalidLength);
  }

  if (!SUPPORTED_CURRENCIES.includes(normalized as Currency)) {
    throw new ErrorException(CurrencyError.unsupported);
  }

  return normalized as Currency;
}
