import type { CurrencyPair } from "../api/types";

export function describeVerdict({ base, quote, verdict }: CurrencyPair): string {
  if (verdict.isSameCurrency) {
    return `${base.name} and ${quote.name} both use ${base.currency}, so there is no exchange rate between them`;
  }

  if (verdict.edge === "unknown") {
    return "There is not enough data to name a stronger side";
  }

  if (verdict.edge === "even") {
    return `${base.name} and ${quote.name} are about even`;
  }

  const [strong, weak] = verdict.edge === "base" ? [base, quote] : [quote, base];
  const size = verdict.strength === "clear" ? "clearly" : "slightly";

  return `The data ${size} favors ${strong.currency ?? strong.name} over ${weak.currency ?? weak.name}`;
}

export function describeCarry({ base, quote, rateGap, verdict }: CurrencyPair): string | undefined {
  if (rateGap === null || rateGap === 0 || verdict.isSameCurrency) {
    return undefined;
  }

  const [high, low] = rateGap > 0 ? [base, quote] : [quote, base];

  return `${high.name} pays ${Math.abs(rateGap).toFixed(2)} points more than ${low.name}. Buying ${high.currency ?? high.name} with ${low.currency ?? low.name} earns about that much a year before broker costs, as long as the exchange rate does not move against it.`;
}
