import type { Currency } from "../api/types";

const PAIRS_SHOWN = 6;

export type RankedPair = { strong: Currency; weak: Currency; gap: number };

export const findFactor = ({ factors }: Currency, key: string) => factors.find((factor) => factor.key === key);

export const byScore = (currencies: Currency[]) =>
  currencies.toSorted((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.name.localeCompare(b.name));

export function widestPairs(currencies: Currency[]): RankedPair[] {
  const scored = byScore(currencies.filter(({ score }) => score !== null));

  return scored
    .flatMap((strong, index) =>
      scored.slice(index + 1).map((weak) => ({ strong, weak, gap: (strong.score ?? 0) - (weak.score ?? 0) })),
    )
    .toSorted((a, b) => b.gap - a.gap)
    .slice(0, PAIRS_SHOWN);
}
