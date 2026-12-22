import { createProviderHttpClient } from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { EquityResearch } from "../api/public/equity-research";
import { createEquityModule } from "../api/public/equity.module";
import { createGetCompanyHandler } from "../application/common/queries/get-company.handler";
import { createGetFundHoldingsHandler } from "../application/common/queries/get-fund-holdings.handler";
import { createListEarningsHandler } from "../application/common/queries/list-earnings.handler";
import { createListFundsHandler } from "../application/common/queries/list-funds.handler";
import { createGetScreenerHandler } from "../application/common/queries/get-screener.handler";
import { createListPricesHandler } from "../application/common/queries/list-prices.handler";
import { createListInsiderTradesHandler } from "../application/common/queries/list-insider-trades.handler";
import { REQUEST_INTERVAL_MS, REQUEST_RETRIES, REQUEST_TIMEOUT_MS } from "./sec/constants/sec";
import { createSecCompanyDirectory } from "./sec/v1/sec-company-directory";
import { createSecCompanyFactSource } from "./sec/v1/sec-company-fact-source";
import { createSecCompanyFilingSource } from "./sec/v1/sec-company-filing-source";
import { createSecFundHoldingSource } from "./sec/v1/sec-fund-holding-source";
import { createSecInsiderReportSource } from "./sec/v1/sec-insider-report-source";
import type { TiingoOptions } from "./tiingo/configurations/tiingo.options";
import {
  PRICE_INTERVAL_MS,
  PRICE_RETRIES,
  PRICE_TIMEOUT_MS,
  TOKEN_SCHEME,
} from "./tiingo/constants/tiingo";
import { createTiingoPriceSource } from "./tiingo/v1/tiingo-price-source";

export function composeEquityModule(
  dataUrl: string,
  archiveUrl: string,
  userAgent: string | undefined,
  clock: Clock,
  tiingo?: TiingoOptions,
): EquityResearch {
  const http = createProviderHttpClient({
    clock,
    minIntervalMs: REQUEST_INTERVAL_MS,
    timeoutMs: REQUEST_TIMEOUT_MS,
    retries: REQUEST_RETRIES,
    ...(userAgent ? { headers: { "User-Agent": userAgent } } : {}),
  });

  const archive = userAgent ? http : undefined;
  const directory = createSecCompanyDirectory(archiveUrl, clock, archive);
  const filings = createSecCompanyFilingSource(dataUrl, clock, http);
  const facts = createSecCompanyFactSource(dataUrl, clock, http);

  const prices =
    tiingo &&
    createTiingoPriceSource(
      tiingo.url,
      clock,
      createProviderHttpClient({
        clock,
        minIntervalMs: PRICE_INTERVAL_MS,
        timeoutMs: PRICE_TIMEOUT_MS,
        retries: PRICE_RETRIES,
        headers: { Authorization: `${TOKEN_SCHEME} ${tiingo.key}` },
      }),
    );

  return createEquityModule({
    getCompany: createGetCompanyHandler(directory, filings, facts, prices, clock),
    listPrices: createListPricesHandler(prices),
    getScreener: createGetScreenerHandler(facts, prices),
    listEarnings: createListEarningsHandler(directory, filings),
    listInsiderTrades: createListInsiderTradesHandler(
      directory,
      filings,
      archive && createSecInsiderReportSource(archiveUrl, clock, archive),
    ),
    listFunds: createListFundsHandler(),
    getFundHoldings: createGetFundHoldingsHandler(
      filings,
      archive && createSecFundHoldingSource(archiveUrl, clock, archive),
    ),
  });
}
