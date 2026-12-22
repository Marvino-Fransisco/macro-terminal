import { createPeriodDate } from "../../shared/value-objects/period-date";
import type { Point } from "../../shared/value-objects/point";
import { PERCENT } from "../constants/feature-parameters";
import { asOf, sortedPoints } from "./alignment";
import { mean } from "./rolling";

export type SectorMonth = {
  readonly month: string;
  readonly market: number;
  readonly returns: Readonly<Record<string, number>>;
};

export type SectorResult = {
  readonly sector: string;
  readonly excess: number;
  readonly beatShare: number;
};

export type RegimeStudy = {
  readonly regime: number;
  readonly months: number;
  readonly episodes: number;
  readonly market: number;
  readonly sectors: readonly SectorResult[];
};

type RatedMonth = SectorMonth & { readonly regime: number };

const share = (matches: number, total: number) => Math.round((PERCENT * matches) / total);

function rateMonths(months: readonly SectorMonth[], regimes: readonly Point[]): RatedMonth[] {
  const points = sortedPoints(regimes);
  const last = points.at(-1)?.periodDate ?? "";

  return months.flatMap((item) => {
    const start = createPeriodDate(`${item.month}-01`);
    const point = start <= last ? asOf(points, start) : undefined;

    return point ? [{ ...item, regime: point.value }] : [];
  });
}

function studySector(sector: string, months: readonly RatedMonth[]): SectorResult[] {
  const gaps = months.flatMap(({ market, returns }) => {
    const value = returns[sector];

    return value === undefined ? [] : [value - market];
  });

  return gaps.length === 0
    ? []
    : [
        {
          sector,
          excess: mean(gaps),
          beatShare: share(gaps.filter((gap) => gap > 0).length, gaps.length),
        },
      ];
}

export type SectorBreadth = {
  readonly month: string;
  readonly months: number;
  readonly rising: number;
  readonly beating: number;
  readonly total: number;
};

const compound = (returns: readonly number[]) =>
  returns.reduce((growth, value) => growth * (1 + value / PERCENT), 1) - 1;

export function sectorBreadth(
  months: readonly SectorMonth[],
  sectors: readonly string[],
  window: number,
): SectorBreadth | null {
  const recent = [...months].sort((a, b) => a.month.localeCompare(b.month)).slice(-window);
  const last = recent.at(-1);

  if (!last) {
    return null;
  }

  const market = compound(recent.map((item) => item.market));

  const gains = sectors.flatMap((sector) =>
    recent.every((item) => item.returns[sector] !== undefined)
      ? [compound(recent.map((item) => item.returns[sector] ?? 0))]
      : [],
  );

  return {
    month: last.month,
    months: recent.length,
    rising: gains.filter((gain) => gain > 0).length,
    beating: gains.filter((gain) => gain > market).length,
    total: gains.length,
  };
}

export function studySectors(
  months: readonly SectorMonth[],
  regimes: readonly Point[],
  sectors: readonly string[],
): RegimeStudy[] {
  const rated = rateMonths(months, regimes);

  return [...new Set(rated.map(({ regime }) => regime))].sort().map((regime) => {
    const matching = rated.filter((item) => item.regime === regime);

    const episodes = rated.filter(
      (item, index) => item.regime === regime && rated[index - 1]?.regime !== regime,
    );

    return {
      regime,
      months: matching.length,
      episodes: episodes.length,
      market: mean(matching.map(({ market }) => market)),
      sectors: sectors
        .flatMap((sector) => studySector(sector, matching))
        .sort((a, b) => b.excess - a.excess),
    };
  });
}
