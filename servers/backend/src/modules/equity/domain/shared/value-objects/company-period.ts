import { QUARTER_SPAN, YEAR_SPAN } from "../constants/periods";
import { fillLastQuarters, periodValues, type Fact, type PeriodValue } from "./fact";

export type StatementLine = {
  readonly key: string;
  readonly tags: readonly string[];
  readonly isInstant: boolean;
  readonly isAdditive: boolean;
};

export type CompanyPeriod = {
  readonly start: string | null;
  readonly end: string;
  readonly values: Readonly<Record<string, number | null>>;
};

function lineValues(
  facts: readonly Fact[],
  { tags, isInstant, isAdditive }: StatementLine,
  isYearly: boolean,
): PeriodValue[] {
  if (isInstant) {
    return periodValues(facts, tags, null);
  }

  const years = periodValues(facts, tags, YEAR_SPAN);

  if (isYearly) {
    return years;
  }

  const quarters = periodValues(facts, tags, QUARTER_SPAN);

  return isAdditive ? fillLastQuarters(quarters, years) : quarters;
}

export function buildPeriods(
  facts: readonly Fact[],
  lines: readonly StatementLine[],
  isYearly: boolean,
): CompanyPeriod[] {
  const series = lines.map((line) => ({ line, values: lineValues(facts, line, isYearly) }));

  const anchor = series
    .filter(({ line, values }) => !line.isInstant && values.length > 0)
    .reduce<(typeof series)[number] | undefined>(
      (best, item) =>
        best && (best.values.at(-1)?.end ?? "") >= (item.values.at(-1)?.end ?? "") ? best : item,
      undefined,
    );

  return (anchor?.values ?? []).map(({ start, end }) => ({
    start,
    end,
    values: Object.fromEntries(
      series.map(({ line, values }) => [
        line.key,
        values.find((value) => value.end === end)?.value ?? null,
      ]),
    ),
  }));
}
