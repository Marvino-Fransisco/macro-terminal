import { CLEAR_GAP, NO_EDGE, SLIGHT_GAP } from "../constants/economy-metrics";
import type { Economy } from "./economy";
import type { EconomyMetric } from "./economy-metric";

export type PairEdge = "base" | "quote" | "even" | "unknown";
export type PairStrength = "clear" | "slight" | "none";

export type PairVerdict = {
  readonly edge: PairEdge;
  readonly strength: PairStrength;
  readonly gap: number | null;
  readonly isSameCurrency: boolean;
};

type Side = { readonly economy: Economy; readonly score: number | null };

const edgeOf = (difference: number): PairEdge => {
  if (difference === 0) {
    return "even";
  }

  return difference > 0 ? "base" : "quote";
};

export function metricEdge(
  { merit }: Pick<EconomyMetric, "merit">,
  base: number | undefined,
  quote: number | undefined,
): PairEdge {
  return base === undefined || quote === undefined ? NO_EDGE : edgeOf(merit(base) - merit(quote));
}

export function pairVerdict(base: Side, quote: Side): PairVerdict {
  const isSameCurrency =
    base.economy.currency !== null && base.economy.currency === quote.economy.currency;

  if (isSameCurrency || base.score === null || quote.score === null) {
    return { edge: NO_EDGE, strength: "none", gap: null, isSameCurrency };
  }

  const gap = base.score - quote.score;
  const size = Math.abs(gap);

  if (size < SLIGHT_GAP) {
    return { edge: "even", strength: "none", gap, isSameCurrency };
  }

  return {
    edge: edgeOf(gap),
    strength: size < CLEAR_GAP ? "slight" : "clear",
    gap,
    isSameCurrency,
  };
}
