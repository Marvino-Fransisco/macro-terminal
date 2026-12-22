import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { summarizeInsiders } from "../../../domain/shared/value-objects/insider-trade";
import { createTicker } from "../../../domain/shared/value-objects/ticker";
import { INSIDER_FORM } from "../../../domain/shared/constants/filing-forms";
import { INSIDER_LIST_PAGE } from "../constants/links";
import { INSIDER_REPORTS_READ } from "../constants/limits";
import type { CompanyDirectory } from "../contracts/outbound/company-directory";
import type { CompanyFilingSource } from "../contracts/outbound/company-filing-source";
import type { InsiderReportSource } from "../contracts/outbound/insider-report-source";
import type { InsiderTradesResponse } from "../dtos/response/insider-trades.response";
import { EquityError } from "../errors/equity.error";
import { toInsiderTradeResponse } from "../mappers/insider-trade.mapper";

export function createListInsiderTradesHandler(
  directory: CompanyDirectory,
  filingSource: CompanyFilingSource,
  reportSource: InsiderReportSource | undefined,
) {
  return {
    async handleAsync(symbol: string, signal?: AbortSignal): Promise<InsiderTradesResponse> {
      const ticker = createTicker(symbol);
      const cik = await directory.findCikAsync(ticker, signal);

      if (cik === undefined) {
        throw new ErrorException(EquityError.companyNotFound).with({ ticker });
      }

      const { filings } = await filingSource.getFilingsAsync(cik, signal);
      const reports = filings.filter(({ form }) => form === INSIDER_FORM);

      const read = reportSource
        ? await Promise.allSettled(
            reports
              .slice(0, INSIDER_REPORTS_READ)
              .map((report) => reportSource.listTradesAsync(cik, report, signal)),
          )
        : [];

      const lists = read.flatMap((result) => (result.status === "fulfilled" ? [result.value] : []));
      const trades = lists.flat().sort((a, b) => b.tradedOn.localeCompare(a.tradedOn));

      return {
        isAvailable: lists.length > 0,
        reports: reports.length,
        summary: summarizeInsiders(trades),
        trades: trades.map(toInsiderTradeResponse),
        url: `${INSIDER_LIST_PAGE}${cik}`,
      };
    },
  };
}
