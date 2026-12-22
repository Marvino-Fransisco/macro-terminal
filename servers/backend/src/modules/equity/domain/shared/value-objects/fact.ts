import { QUARTERS_PER_YEAR } from "../constants/periods";
import { addDays, daysBetween } from "./day";

export type Fact = {
  readonly tag: string;
  readonly start: string | null;
  readonly end: string;
  readonly value: number;
  readonly filed: string;
};

export type PeriodValue = {
  readonly start: string | null;
  readonly end: string;
  readonly value: number;
};

export type Span = { readonly minDays: number; readonly maxDays: number };

function fits({ start, end }: Fact, span: Span | null): boolean {
  if (span === null || start === null) {
    return span === null && start === null;
  }

  const days = daysBetween(start, end);

  return days >= span.minDays && days <= span.maxDays;
}

export function periodValues(
  facts: readonly Fact[],
  tags: readonly string[],
  span: Span | null,
): PeriodValue[] {
  const byEnd = new Map<string, Fact & { readonly rank: number }>();

  tags.forEach((tag, rank) => {
    for (const fact of facts.filter((item) => item.tag === tag && fits(item, span))) {
      const kept = byEnd.get(fact.end);

      if (!kept || (kept.rank === rank && fact.filed > kept.filed)) {
        byEnd.set(fact.end, { ...fact, rank });
      }
    }
  });

  return [...byEnd.values()]
    .sort((a, b) => a.end.localeCompare(b.end))
    .map(({ start, end, value }) => ({ start, end, value }));
}

export function fillLastQuarters(
  quarters: readonly PeriodValue[],
  years: readonly PeriodValue[],
): PeriodValue[] {
  const filled = years.flatMap((year) => {
    const inside = quarters.filter(
      ({ start, end }) =>
        start !== null && year.start !== null && start >= year.start && end < year.end,
    );

    const last = inside.at(-1);
    const isMissing = !quarters.some(({ end }) => end === year.end);

    return last && isMissing && inside.length === QUARTERS_PER_YEAR - 1
      ? [
          {
            start: addDays(last.end, 1),
            end: year.end,
            value: year.value - inside.reduce((sum, { value }) => sum + value, 0),
          },
        ]
      : [];
  });

  return [...quarters, ...filled].sort((a, b) => a.end.localeCompare(b.end));
}
