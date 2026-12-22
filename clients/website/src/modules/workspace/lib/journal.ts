import type { Trade } from "../api/types";

const PERCENT = 100;
const UNKNOWN = "Not recorded";

export type TradeStats = { label: string; count: number; winShare: number; average: number };

function summarize(label: string, returns: number[]): TradeStats {
  const total = returns.reduce((sum, value) => sum + value, 0);
  const wins = returns.filter((value) => value > 0).length;

  return {
    label,
    count: returns.length,
    winShare: returns.length > 0 ? Math.round((PERCENT * wins) / returns.length) : 0,
    average: returns.length > 0 ? total / returns.length : 0,
  };
}

export function summarizeTrades(trades: Trade[], labelOf: (trade: Trade) => string | null | undefined): TradeStats[] {
  const groups = new Map<string, number[]>();

  for (const trade of trades) {
    if (trade.returnPercent !== null) {
      const label = labelOf(trade) ?? UNKNOWN;

      groups.set(label, [...(groups.get(label) ?? []), trade.returnPercent]);
    }
  }

  return [...groups.entries()].map(([label, returns]) => summarize(label, returns));
}

export function openReturn({ side, entryPrice }: Trade, price: number | null | undefined): number | null {
  if (price === null || price === undefined || entryPrice <= 0) {
    return null;
  }

  const move = (PERCENT * (price - entryPrice)) / entryPrice;

  return side === "long" ? move : -move;
}

export const formatReturn = (value: number) => `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;
