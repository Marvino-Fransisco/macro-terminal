import type { createGetCompanyHandler } from "../../application/common/queries/get-company.handler";
import type { createGetFundHoldingsHandler } from "../../application/common/queries/get-fund-holdings.handler";
import type { createListEarningsHandler } from "../../application/common/queries/list-earnings.handler";
import type { createListFundsHandler } from "../../application/common/queries/list-funds.handler";
import type { createGetScreenerHandler } from "../../application/common/queries/get-screener.handler";
import type { createListPricesHandler } from "../../application/common/queries/list-prices.handler";
import type { createListInsiderTradesHandler } from "../../application/common/queries/list-insider-trades.handler";
import type { EquityResearch } from "./equity-research";

export function createEquityModule(handlers: {
  readonly getCompany: ReturnType<typeof createGetCompanyHandler>;
  readonly listEarnings: ReturnType<typeof createListEarningsHandler>;
  readonly listInsiderTrades: ReturnType<typeof createListInsiderTradesHandler>;
  readonly listFunds: ReturnType<typeof createListFundsHandler>;
  readonly getFundHoldings: ReturnType<typeof createGetFundHoldingsHandler>;
  readonly listPrices: ReturnType<typeof createListPricesHandler>;
  readonly getScreener: ReturnType<typeof createGetScreenerHandler>;
}): EquityResearch {
  return {
    getCompanyAsync: (ticker, signal) => handlers.getCompany.handleAsync(ticker, signal),
    listEarningsAsync: (tickers, signal) => handlers.listEarnings.handleAsync(tickers, signal),
    listInsiderTradesAsync: (ticker, signal) =>
      handlers.listInsiderTrades.handleAsync(ticker, signal),
    listFundsAsync: () => handlers.listFunds.handleAsync(),
    getFundHoldingsAsync: (id, signal) => handlers.getFundHoldings.handleAsync(id, signal),
    listPricesAsync: (tickers, signal) => handlers.listPrices.handleAsync(tickers, signal),
    getScreenerAsync: (signal) => handlers.getScreener.handleAsync(signal),
  };
}
