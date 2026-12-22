import { PERCENT } from "../constants/periods";
import { LineKey } from "../constants/line-keys";
import type { CompanyPeriod } from "./company-period";

export type CompanyRatios = {
  readonly grossMargin: number | null;
  readonly operatingMargin: number | null;
  readonly netMargin: number | null;
  readonly revenueGrowth: number | null;
  readonly freeCashFlow: number | null;
  readonly debtToEquity: number | null;
  readonly returnOnEquity: number | null;
};

type Value = number | null | undefined;

const share = (part: Value, whole: Value): number | null =>
  part === null || part === undefined || !whole || whole <= 0 ? null : (PERCENT * part) / whole;

export function readRatios(
  { values }: CompanyPeriod,
  earlier: CompanyPeriod | undefined,
): CompanyRatios {
  const revenue = values[LineKey.revenue];
  const before = earlier?.values[LineKey.revenue];
  const cashFlow = values[LineKey.operatingCashFlow];
  const growth = share(revenue, before);

  return {
    grossMargin: share(values[LineKey.grossProfit], revenue),
    operatingMargin: share(values[LineKey.operatingIncome], revenue),
    netMargin: share(values[LineKey.netIncome], revenue),
    revenueGrowth: growth === null ? null : growth - PERCENT,
    freeCashFlow:
      cashFlow === null || cashFlow === undefined
        ? null
        : cashFlow - (values[LineKey.capitalSpending] ?? 0),
    debtToEquity: share(values[LineKey.debt], values[LineKey.equity]),
    returnOnEquity: share(values[LineKey.netIncome], values[LineKey.equity]),
  };
}
