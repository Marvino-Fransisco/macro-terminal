import { LineKey } from "../constants/line-keys";
import { PERCENT } from "../constants/periods";
import type { CompanyPeriod } from "./company-period";
import { readRatios } from "./company-ratios";

export type ShareValuation = {
  readonly marketValue: number | null;
  readonly priceToEarnings: number | null;
  readonly priceToSales: number | null;
  readonly cashFlowYield: number | null;
};

const ratio = (top: number | null | undefined, bottom: number | null | undefined): number | null =>
  top === null || top === undefined || !bottom || bottom <= 0 ? null : top / bottom;

export function valueShares(price: number, year: CompanyPeriod): ShareValuation {
  const shares = year.values[LineKey.shares];
  const marketValue = shares ? price * shares : null;
  const cashFlow = ratio(readRatios(year, undefined).freeCashFlow, marketValue);

  return {
    marketValue,
    priceToEarnings: ratio(price, year.values[LineKey.earningsPerShare]),
    priceToSales: ratio(marketValue, year.values[LineKey.revenue]),
    cashFlowYield: cashFlow === null ? null : PERCENT * cashFlow,
  };
}
