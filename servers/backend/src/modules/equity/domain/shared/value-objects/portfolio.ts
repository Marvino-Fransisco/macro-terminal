import { PERCENT } from "../constants/periods";
import type { PositionChange } from "../enumerations/position-change";

export type Holding = {
  readonly issuer: string;
  readonly cusip: string;
  readonly value: number;
  readonly shares: number;
};

export type Position = Holding & {
  readonly weight: number;
  readonly change: PositionChange;
  readonly sharesChange: number | null;
};

export type Portfolio = {
  readonly total: number;
  readonly positions: readonly Position[];
  readonly exits: readonly Holding[];
};

export function mergeHoldings(rows: readonly Holding[]): Holding[] {
  const merged = new Map<string, Holding>();

  for (const row of rows) {
    const kept = merged.get(row.cusip);

    merged.set(
      row.cusip,
      kept ? { ...kept, value: kept.value + row.value, shares: kept.shares + row.shares } : row,
    );
  }

  return [...merged.values()].sort((a, b) => b.value - a.value);
}

function changeOf(shares: number, before: number | undefined): PositionChange {
  if (before === undefined) {
    return "new";
  }

  if (shares === before) {
    return "unchanged";
  }

  return shares > before ? "added" : "trimmed";
}

export function comparePortfolios(
  current: readonly Holding[],
  previous: readonly Holding[] | undefined,
): Portfolio {
  const holdings = mergeHoldings(current);
  const earlier = new Map(mergeHoldings(previous ?? []).map((holding) => [holding.cusip, holding]));
  const total = holdings.reduce((sum, { value }) => sum + value, 0);
  const held = new Set(holdings.map(({ cusip }) => cusip));

  return {
    total,
    positions: holdings.map((holding) => {
      const before = previous ? earlier.get(holding.cusip)?.shares : holding.shares;

      return {
        ...holding,
        weight: total > 0 ? (PERCENT * holding.value) / total : 0,
        change: changeOf(holding.shares, before),
        sharesChange: before ? PERCENT * (holding.shares / before - 1) : null,
      };
    }),
    exits: [...earlier.values()].filter(({ cusip }) => !held.has(cusip)),
  };
}
