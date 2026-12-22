import { createProviderHttpClient } from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { EquityResearch } from "../api/public/equity-research";
import { createEquityModule } from "../api/public/equity.module";
import { createGetCompanyHandler } from "../application/common/queries/get-company.handler";
import { createGetFundHoldingsHandler } from "../application/common/queries/get-fund-holdings.handler";
import { createListEarningsHandler } from "../application/common/queries/list-earnings.handler";
import { createListFundsHandler } from "../application/common/queries/list-funds.handler";
import { createListInsiderTradesHandler } from "../application/common/queries/list-insider-trades.handler";
import { REQUEST_INTERVAL_MS, REQUEST_RETRIES, REQUEST_TIMEOUT_MS } from "./sec/constants/sec";
import { createSecCompanyDirectory } from "./sec/v1/sec-company-directory";
import { createSecCompanyFactSource } from "./sec/v1/sec-company-fact-source";
import { createSecCompanyFilingSource } from "./sec/v1/sec-company-filing-source";
import { createSecFundHoldingSource } from "./sec/v1/sec-fund-holding-source";
import { createSecInsiderReportSource } from "./sec/v1/sec-insider-report-source";

export function composeEquityModule(
  dataUrl: string,
  archiveUrl: string,
  userAgent: string | undefined,
  clock: Clock,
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

  return createEquityModule({
    getCompany: createGetCompanyHandler(
      directory,
      filings,
      createSecCompanyFactSource(dataUrl, clock, http),
      clock,
    ),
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
