import type { Currency } from "../api/types";

const QUOTE_ORDER = ["EUR", "GBP", "AUD", "NZD", "USD", "CAD", "CHF", "JPY"];

const rank = (currency: string) => {
  const index = QUOTE_ORDER.indexOf(currency);

  return index === -1 ? QUOTE_ORDER.length : index;
};

export function pairSymbol(base: Currency, quote: Currency): string | undefined {
  if (!base.currency || !quote.currency || base.currency === quote.currency) {
    return undefined;
  }

  const pair = [base.currency, quote.currency].toSorted((a, b) => rank(a) - rank(b));

  return `FX_IDC:${pair.join("")}`;
}
