import { ErrorException } from "../errors/error-exception";
import { CurrencyError } from "../errors/currency.error";
import { CURRENCY_LENGTH } from "../constants/currency";
import { SUPPORTED_CURRENCIES, type Currency } from "../enumerations/currency";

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
