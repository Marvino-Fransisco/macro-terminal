import { Elysia } from "elysia";
import type { MacroData } from "@/modules/macro/api/public/macro-data";
import type { MacroCurrencies } from "@/modules/macro/api/public/macro-currencies";
import type { MacroStocks } from "@/modules/macro/api/public/macro-stocks";
import type { MacroMarkets } from "@/modules/macro/api/public/macro-markets";
import { createAuctionsController } from "@/modules/macro/api/http/controllers/auctions.controller";
import { createPriceMovesController } from "@/modules/macro/api/http/controllers/price-moves.controller";
import { createMarketWeatherController } from "@/modules/macro/api/http/controllers/market-weather.controller";
import { createPolicyStanceController } from "@/modules/macro/api/http/controllers/policy-stance.controller";
import { createReleaseReactionsController } from "@/modules/macro/api/http/controllers/release-reactions.controller";
import { createSectorPlaybookController } from "@/modules/macro/api/http/controllers/sector-playbook.controller";
import { createValuationController } from "@/modules/macro/api/http/controllers/valuation.controller";
import { createMarketMoodController } from "@/modules/macro/api/http/controllers/market-mood.controller";
import { createRecentChangesController } from "@/modules/macro/api/http/controllers/recent-changes.controller";
import { createStockWeatherController } from "@/modules/macro/api/http/controllers/stock-weather.controller";
import type { MacroTerminal } from "@/modules/macro/api/public/macro-terminal";
import { createTerminalController } from "@/modules/macro/api/http/controllers/terminal.controller";
import { createCalendarController } from "@/modules/macro/api/http/controllers/calendar.controller";
import { createCompareController } from "@/modules/macro/api/http/controllers/compare.controller";
import { createCountriesController } from "@/modules/macro/api/http/controllers/countries.controller";
import { createIndicatorsController } from "@/modules/macro/api/http/controllers/indicators.controller";
import { createOverviewController } from "@/modules/macro/api/http/controllers/overview.controller";
import { createSeriesController } from "@/modules/macro/api/http/controllers/series.controller";
import { createCurrenciesController } from "@/modules/macro/api/http/controllers/currencies.controller";
import { createNewsController } from "@/modules/news/api/http/controllers/news.controller";
import type { NewsArticles } from "@/modules/news/api/public/news-articles";
import { createPositioningController } from "@/modules/positioning/api/http/controllers/positioning.controller";
import type { PositioningReports } from "@/modules/positioning/api/public/positioning-reports";
import { createAccessPlugin, type AccessChecker } from "@/platform/http/access";
import { httpErrorPlugin } from "@/platform/http/http-error.plugin";
import type { WorkspaceModule } from "@/modules/workspace/api/public/workspace-module";
import { createCompaniesController } from "@/modules/equity/api/http/controllers/companies.controller";
import { createEarningsController } from "@/modules/equity/api/http/controllers/earnings.controller";
import { createFundsController } from "@/modules/equity/api/http/controllers/funds.controller";
import { createPricesController } from "@/modules/equity/api/http/controllers/prices.controller";
import { createScreenerController } from "@/modules/equity/api/http/controllers/screener.controller";
import type { EquityResearch } from "@/modules/equity/api/public/equity-research";
import { createProfileController } from "@/modules/workspace/api/http/controllers/profile.controller";
import { createTradesController } from "@/modules/workspace/api/http/controllers/trades.controller";

export interface HttpRouterDependencies {
  readonly prefix: string;
  readonly macro: MacroData & MacroTerminal & MacroCurrencies & MacroStocks & MacroMarkets;
  readonly news: NewsArticles;
  readonly positioning: PositioningReports;
  readonly checker: AccessChecker;
  readonly workspace: WorkspaceModule;
  readonly equity: EquityResearch;
}

export function createHttpRouter({
  prefix,
  macro,
  news,
  positioning,
  checker,
  workspace,
  equity,
}: HttpRouterDependencies) {
  const access = createAccessPlugin(checker);

  return new Elysia({ prefix })
    .use(httpErrorPlugin)
    .use(createCountriesController(macro, access))
    .use(createIndicatorsController(macro, access))
    .use(createSeriesController(macro, access))
    .use(createOverviewController(macro, access))
    .use(createCompareController(macro, access))
    .use(createCalendarController(macro, access))
    .use(createCurrenciesController(macro, access))
    .use(createStockWeatherController(macro, access))
    .use(createValuationController(macro, access))
    .use(createMarketWeatherController(macro, access))
    .use(createPriceMovesController(macro, access))
    .use(createAuctionsController(macro, access))
    .use(createMarketMoodController(macro, access))
    .use(createRecentChangesController(macro, access))
    .use(createSectorPlaybookController(macro, access))
    .use(createReleaseReactionsController(macro, access))
    .use(createPolicyStanceController(macro, access))
    .use(createTerminalController(macro, access))
    .use(createCompaniesController(equity, access))
    .use(createEarningsController(equity, access))
    .use(createFundsController(equity, access))
    .use(createPricesController(equity, access))
    .use(createScreenerController(equity, access))
    .use(createNewsController(news, access))
    .use(createPositioningController(positioning, access))
    .use(createProfileController(workspace, access))
    .use(createTradesController(workspace, access));
}
