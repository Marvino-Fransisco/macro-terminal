import { daysBefore, type PeriodDate } from "../../shared/value-objects/period-date";
import type { Point } from "../../shared/value-objects/point";
import { MAX_MARKET_CLOSURE_DAYS } from "../constants/reaction-parameters";
import { PERCENT } from "../constants/feature-parameters";
import { sortedPoints } from "./alignment";
import { mean } from "./rolling";

export type ReactionEvent = { readonly date: PeriodDate; readonly outcome: string };
export type ReactionMove = ReactionEvent & { readonly move: number };

export type ReactionSummary = {
  readonly count: number;
  readonly average: number;
  readonly upShare: number;
};

export type ReactionOutcome = ReactionSummary & { readonly outcome: string };

export type Reaction = ReactionSummary & {
  readonly size: number;
  readonly best: ReactionMove;
  readonly worst: ReactionMove;
  readonly outcomes: readonly ReactionOutcome[];
  readonly moves: readonly ReactionMove[];
};

export function dailyMoves(prices: readonly Point[]): Point[] {
  const points = sortedPoints(prices);

  return points.flatMap((point, index) => {
    const previous = points[index - 1];

    return previous && previous.value !== 0
      ? [{ ...point, value: PERCENT * (point.value / previous.value - 1) }]
      : [];
  });
}

export const averageSize = (moves: readonly Point[]): number | null =>
  moves.length === 0 ? null : mean(moves.map(({ value }) => Math.abs(value)));

const summarize = (moves: readonly ReactionMove[]): ReactionSummary => ({
  count: moves.length,
  average: mean(moves.map(({ move }) => move)),
  upShare: Math.round((PERCENT * moves.filter(({ move }) => move > 0).length) / moves.length),
});

export function measureReaction(
  moves: readonly Point[],
  events: readonly ReactionEvent[],
): Reaction | undefined {
  const matched = events
    .flatMap(({ date, outcome }): ReactionMove[] => {
      const day = moves.find(({ periodDate }) => periodDate >= date);

      return day && daysBefore(day.periodDate, MAX_MARKET_CLOSURE_DAYS) <= date
        ? [{ date: day.periodDate, outcome, move: day.value }]
        : [];
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const ranked = matched.toSorted((a, b) => b.move - a.move);
  const best = ranked[0];
  const worst = ranked.at(-1);

  if (!best || !worst) {
    return undefined;
  }

  return {
    ...summarize(matched),
    size: mean(matched.map(({ move }) => Math.abs(move))),
    best,
    worst,
    outcomes: [...new Set(matched.map(({ outcome }) => outcome))].sort().map((outcome) => ({
      outcome,
      ...summarize(matched.filter((item) => item.outcome === outcome)),
    })),
    moves: matched,
  };
}
