import { buildPeriods } from "../../../domain/shared/value-objects/company-period";
import { readRatios } from "../../../domain/shared/value-objects/company-ratios";
import { KNOWN_COMPANIES } from "../constants/companies";
import { PERIODS_COMPARED } from "../constants/limits";
import { STATEMENT_LINES } from "../constants/statement-lines";
import type { CompanyFactSource } from "../contracts/outbound/company-fact-source";
import type { PriceSource } from "../contracts/outbound/price-source";
import type { ScreenerResponse } from "../dtos/response/screener.response";
import { toPriceResponse, toShareValuationResponse } from "../mappers/price.mapper";

export function createGetScreenerHandler(
  factSource: CompanyFactSource,
  priceSource: PriceSource | undefined,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<ScreenerResponse> {
      const rows = await Promise.all(
        Object.entries(KNOWN_COMPANIES).map(async ([ticker, cik]) => {
          const [facts, bars] = await Promise.all([
            factSource.listFactsAsync(cik, signal).catch(() => []),
            priceSource?.listBarsAsync(ticker, signal).catch(() => undefined),
          ]);

          const years = buildPeriods(facts, STATEMENT_LINES, true);

          const [earlier, year] =
            years.length > 1 ? years.slice(-PERIODS_COMPARED) : [undefined, years[0]];

          const ratios = year ? readRatios(year, earlier) : undefined;

          return {
            ticker,
            yearEnd: year?.end ?? null,
            revenueGrowth: ratios?.revenueGrowth ?? null,
            grossMargin: ratios?.grossMargin ?? null,
            netMargin: ratios?.netMargin ?? null,
            returnOnEquity: ratios?.returnOnEquity ?? null,
            debtToEquity: ratios?.debtToEquity ?? null,
            valuation: toShareValuationResponse(bars, year),
            price: toPriceResponse(ticker, bars),
          };
        }),
      );

      return { isConnected: priceSource !== undefined, rows };
    },
  };
}
