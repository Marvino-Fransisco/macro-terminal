import { LineKey } from "../../../domain/shared/constants/line-keys";
import type { CompanyPeriod } from "../../../domain/shared/value-objects/company-period";
import { readRatios } from "../../../domain/shared/value-objects/company-ratios";
import { estimateNextReport, resultDays } from "../../../domain/shared/value-objects/report-dates";
import { isResultsReport } from "../../../domain/shared/value-objects/results-report";
import { FILING_PAGE } from "../constants/links";
import { REPORTS_SHOWN } from "../constants/limits";
import type { CompanyFilingsModel } from "../dtos/params/company-filings.model";
import type { FilingModel } from "../dtos/params/filing.model";
import type { CompanyPeriodResponse } from "../dtos/response/company-period.response";
import type { EarningsResponse } from "../dtos/response/earnings.response";
import type { FilingResponse } from "../dtos/response/filing.response";

export const toFilingResponse = (cik: number, filing: FilingModel): FilingResponse => ({
  form: filing.form,
  filedOn: filing.filedOn,
  isResults: isResultsReport(filing.form, filing.items),
  url: `${FILING_PAGE}/${cik}/${filing.folder}/${filing.document}`,
});

export function toEarningsResponse(
  ticker: string,
  company: CompanyFilingsModel | undefined,
): EarningsResponse {
  const history = resultDays(
    (company?.filings ?? [])
      .filter(({ form, items }) => isResultsReport(form, items))
      .map(({ filedOn }) => filedOn),
  );

  return {
    ticker,
    name: company?.name ?? null,
    lastReported: history[0] ?? null,
    estimatedNext: estimateNextReport(history),
    history: history.slice(0, REPORTS_SHOWN),
  };
}

export function toPeriodResponses(
  periods: readonly CompanyPeriod[],
  lag: number,
  shown: number,
): CompanyPeriodResponse[] {
  return periods
    .map((period, index) => {
      const { values, start, end } = period;
      const { freeCashFlow, ...ratios } = readRatios(period, periods[index - lag]);

      return {
        start,
        end,
        revenue: values[LineKey.revenue] ?? null,
        grossProfit: values[LineKey.grossProfit] ?? null,
        operatingIncome: values[LineKey.operatingIncome] ?? null,
        netIncome: values[LineKey.netIncome] ?? null,
        earningsPerShare: values[LineKey.earningsPerShare] ?? null,
        operatingCashFlow: values[LineKey.operatingCashFlow] ?? null,
        capitalSpending: values[LineKey.capitalSpending] ?? null,
        freeCashFlow,
        dividends: values[LineKey.dividends] ?? null,
        buybacks: values[LineKey.buybacks] ?? null,
        shares: values[LineKey.shares] ?? null,
        assets: values[LineKey.assets] ?? null,
        liabilities: values[LineKey.liabilities] ?? null,
        equity: values[LineKey.equity] ?? null,
        cash: values[LineKey.cash] ?? null,
        debt: values[LineKey.debt] ?? null,
        ...ratios,
      };
    })
    .slice(-shown);
}
