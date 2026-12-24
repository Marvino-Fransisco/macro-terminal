import { createGetCurrencyBoardHandler } from "../application/countries/queries/get-currency-board.handler";
import { createListAuctionsHandler } from "../application/common/queries/list-auctions.handler";
import type { AuctionSource } from "../application/common/contracts/outbound/auction-source";
import type { MacroApi } from "../api/public/macro-api";
import { createGetCurrencyPairHandler } from "../application/countries/queries/get-currency-pair.handler";
import { createSeedGlobalSeriesHandler } from "../application/series/commands/seed-global-series.handler";
import { createGetYieldCurveHandler } from "../application/series/queries/get-yield-curve.handler";
import { createGetPolicyStanceHandler } from "../application/common/queries/get-policy-stance.handler";
import { createGetReleaseReactionsHandler } from "../application/feature-observations/queries/get-release-reactions.handler";
import { createGetSectorPlaybookHandler } from "../application/feature-observations/queries/get-sector-playbook.handler";
import { createGetStockWeatherHandler } from "../application/feature-observations/queries/get-stock-weather.handler";
import { createGetIndicatorBoardHandler } from "../application/indicators/queries/get-indicator-board.handler";
import type { IndustryReturnsSource } from "../application/common/contracts/outbound/industry-returns-source";
import type { PolicyMeetingSource } from "../application/common/contracts/outbound/policy-meeting-source";
import type { ReleaseHistorySource } from "../application/common/contracts/outbound/release-history-source";
import { createGetValuationHandler } from "../application/feature-observations/queries/get-valuation.handler";
import { createGetMarketWeatherHandler } from "../application/feature-observations/queries/get-market-weather.handler";
import { createGetPriceMovesHandler } from "../application/series/queries/get-price-moves.handler";
import { createGetMarketMoodHandler } from "../application/feature-observations/queries/get-market-mood.handler";
import { createGetRecentChangesHandler } from "../application/indicators/queries/get-recent-changes.handler";
import { createRecentUpdatesQuery } from "./postgresql/series/queries/recent-updates.query";
import { createMetricHistoriesQuery } from "./postgresql/series/queries/metric-histories.query";
import { createPanelPointsQuery } from "./postgresql/series/queries/panel-points.query";
import { createSeedReferencesHandler } from "../application/countries/commands/seed-references.handler";
import { createSeedUsSeriesHandler } from "../application/series/commands/seed-us-series.handler";
import { createSeedWorldBankSeriesHandler } from "../application/series/commands/seed-world-bank-series.handler";
import { createRefreshSeriesHandler } from "../application/series/commands/refresh-series.handler";
import { createGetMetricHistoryHandler } from "../application/common/queries/get-metric-history.handler";
import { createGetTerminalHandler } from "../application/common/queries/get-terminal.handler";
import { BLS_SOURCE } from "../domain/indicators/constants/bls-source";
import { TREASURY_SOURCE } from "../domain/indicators/constants/treasury-source";
import { US_PROVIDER } from "../domain/indicators/constants/us-provider";
import { FRED_SOURCE } from "../domain/indicators/constants/fred-source";
import { createLatestPointsQuery } from "./postgresql/series/queries/latest-points.query";
import { createDrizzleUnitOfWork } from "@/platform/persistence/drizzle-unit-of-work";
import type { CountrySource } from "../application/common/contracts/outbound/country-source";
import { createCountryRepository } from "./postgresql/countries/repositories/country-repository";
import { createIndicatorRepository } from "./postgresql/indicators/repositories/indicator-repository";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { createMacroModule } from "../api/public/macro.module";
import type { MacroDataProviderResolver } from "../application/common/contracts/outbound/macro-data-provider-resolver";
import { createClaimDueSeriesHandler } from "../application/series/commands/claim-due-series.handler";
import { createCompareSeriesHandler } from "../application/series/queries/compare-series.handler";
import { createComputeFeaturesHandler } from "../application/feature-observations/commands/compute-features.handler";
import { createGetCalendarHandler } from "../application/release-events/queries/get-calendar.handler";
import { createGetCoverageHandler } from "../application/series/queries/get-coverage.handler";
import { createGetOverviewHandler } from "../application/series/queries/get-overview.handler";
import { createGetSeriesHandler } from "../application/series/queries/get-series.handler";
import { createImportReleaseEventsHandler } from "../application/release-events/commands/import-release-events.handler";
import { createIngestSeriesHandler } from "../application/series/commands/ingest-series.handler";
import { createListCountriesHandler } from "../application/countries/queries/list-countries.handler";
import { createListIndicatorsHandler } from "../application/indicators/queries/list-indicators.handler";
import { createListPendingFeatureJobsHandler } from "../application/feature-observations/queries/list-pending-feature-jobs.handler";
import { createListProviderFailuresHandler } from "../application/series/queries/list-provider-failures.handler";
import { createGetCompositeSeriesHandler } from "../application/feature-observations/queries/get-composite-series.handler";
import { createFindCountryQuery } from "./postgresql/countries/queries/find-country.query";
import { createListCountriesQuery } from "./postgresql/countries/queries/list-countries.query";
import { createFindIndicatorQuery } from "./postgresql/indicators/queries/find-indicator.query";
import { createListIndicatorsQuery } from "./postgresql/indicators/queries/list-indicators.query";
import { createCountrySeriesQuery } from "./postgresql/series/queries/country-series.query";
import { createSeriesCoverageQuery } from "./postgresql/series/queries/series-coverage.query";
import { createSeriesHistoryQuery } from "./postgresql/series/queries/series-history.query";
import { createProviderFailuresQuery } from "./postgresql/series/queries/provider-failures.query";
import { createVintagesQuery } from "./postgresql/observations/queries/vintages.query";
import { createReleaseCalendarQuery } from "./postgresql/release-events/queries/release-calendar.query";
import { createFeatureHistoryQuery } from "./postgresql/feature-observations/queries/feature-history.query";
import { createPendingFeatureJobsQuery } from "./postgresql/feature-observations/queries/pending-feature-jobs.query";
import { createDrizzleFeatureStore } from "./postgresql/feature-observations/repositories/drizzle-feature-store";
import { createReleaseEventRepository } from "./postgresql/release-events/repositories/release-event-repository";
import { createDrizzleIngestionLog } from "./postgresql/series/repositories/drizzle-ingestion-log";
import { createSeriesRepository } from "./postgresql/series/repositories/series-repository";

function createSeedHandlers(
  db: Database,
  {
    resolve,
    countrySource,
  }: { readonly resolve: MacroDataProviderResolver; readonly countrySource: CountrySource },
  clock: Clock,
) {
  const countries = createListCountriesQuery(db);
  const indicators = createListIndicatorsQuery(db);
  const country = createFindCountryQuery(db);
  const seriesRepository = createSeriesRepository(db);
  const unitOfWork = createDrizzleUnitOfWork(db);

  return {
    seedReferences: createSeedReferencesHandler(
      countrySource,
      createCountryRepository(db),
      createIndicatorRepository(db),
      unitOfWork,
      clock,
    ),
    seedUsSeries: createSeedUsSeriesHandler(
      country,
      indicators,
      seriesRepository,
      resolve,
      clock,
      FRED_SOURCE,
    ),
    seedBlsSeries: createSeedUsSeriesHandler(
      country,
      indicators,
      seriesRepository,
      resolve,
      clock,
      BLS_SOURCE,
    ),
    seedGlobalSeries: createSeedGlobalSeriesHandler(
      countries,
      indicators,
      seriesRepository,
      resolve,
      clock,
      "bis",
    ),
    seedOecdSeries: createSeedGlobalSeriesHandler(
      countries,
      indicators,
      seriesRepository,
      resolve,
      clock,
      US_PROVIDER,
    ),
    seedTreasurySeries: createSeedUsSeriesHandler(
      country,
      indicators,
      seriesRepository,
      resolve,
      clock,
      TREASURY_SOURCE,
    ),
    seedWorldBankSeries: createSeedWorldBankSeriesHandler(
      countries,
      indicators,
      seriesRepository,
      resolve,
      clock,
    ),
  };
}

function createMarketHandlers(
  db: Database,
  {
    industryReturns,
    policyMeetings,
    releaseHistory,
    auctions,
  }: {
    readonly industryReturns: IndustryReturnsSource;
    readonly policyMeetings: PolicyMeetingSource;
    readonly releaseHistory?: ReleaseHistorySource | undefined;
    readonly auctions?: AuctionSource | undefined;
  },
  clock: Clock,
) {
  const metricHistories = createMetricHistoriesQuery(db);

  return {
    getIndicatorBoard: createGetIndicatorBoardHandler(metricHistories, clock),
    getPolicyStance: createGetPolicyStanceHandler(metricHistories, policyMeetings, clock),
    getStockWeather: createGetStockWeatherHandler(metricHistories, clock),
    getValuation: createGetValuationHandler(metricHistories, clock),
    getMarketWeather: createGetMarketWeatherHandler(metricHistories, clock),
    getPriceMoves: createGetPriceMovesHandler(metricHistories, clock),
    listAuctions: createListAuctionsHandler(auctions),
    getMarketMood: createGetMarketMoodHandler(metricHistories, industryReturns, clock),
    getRecentChanges: createGetRecentChangesHandler(
      metricHistories,
      createRecentUpdatesQuery(db),
      clock,
    ),
    getSectorPlaybook: createGetSectorPlaybookHandler(metricHistories, industryReturns),
    getReleaseReactions: createGetReleaseReactionsHandler(
      metricHistories,
      policyMeetings,
      releaseHistory,
      clock,
    ),
  };
}

export function composeMacroModule(
  db: Database,
  sources: {
    readonly resolve: MacroDataProviderResolver;
    readonly countrySource: CountrySource;
    readonly industryReturns: IndustryReturnsSource;
    readonly policyMeetings: PolicyMeetingSource;
    readonly releaseHistory?: ReleaseHistorySource | undefined;
    readonly auctions?: AuctionSource | undefined;
  },
  clock: Clock,
): MacroApi {
  const { resolve } = sources;
  const countries = createListCountriesQuery(db);
  const indicators = createListIndicatorsQuery(db);
  const country = createFindCountryQuery(db);
  const indicator = createFindIndicatorQuery(db);
  const countrySeries = createCountrySeriesQuery(db);
  const coverage = createSeriesCoverageQuery(db);
  const history = createSeriesHistoryQuery(db);
  const calendar = createReleaseCalendarQuery(db);
  const seriesRepository = createSeriesRepository(db);
  const unitOfWork = createDrizzleUnitOfWork(db);
  const features = createFeatureHistoryQuery(db);
  const panel = createPanelPointsQuery(db);
  const composite = createGetCompositeSeriesHandler(country, countrySeries, features);

  return createMacroModule({
    listCountries: createListCountriesHandler(countries, coverage),
    listIndicators: createListIndicatorsHandler(indicators),
    getSeries: createGetSeriesHandler(
      country,
      indicator,
      history,
      createVintagesQuery(db),
      composite,
    ),
    getOverview: createGetOverviewHandler(country, countrySeries, history, calendar, clock),
    compareSeries: createCompareSeriesHandler(country, indicator, history),
    getCalendar: createGetCalendarHandler(country, calendar),
    getCoverage: createGetCoverageHandler(coverage, clock),
    claimDueSeries: createClaimDueSeriesHandler(seriesRepository, clock),
    ingestSeries: createIngestSeriesHandler(
      seriesRepository,
      history,
      createDrizzleIngestionLog(db),
      resolve,
      clock,
    ),
    listPendingFeatureJobs: createListPendingFeatureJobsHandler(createPendingFeatureJobsQuery(db)),
    computeFeatures: createComputeFeaturesHandler(
      countrySeries,
      history,
      createDrizzleFeatureStore(db),
      clock,
    ),
    listProviderFailures: createListProviderFailuresHandler(createProviderFailuresQuery(db)),
    importReleaseEvents: createImportReleaseEventsHandler(
      createReleaseEventRepository(db),
      seriesRepository,
      unitOfWork,
      resolve,
      clock,
    ),
    getTerminal: createGetTerminalHandler(
      country,
      countrySeries,
      createLatestPointsQuery(db),
      createPendingFeatureJobsQuery(db),
      clock,
    ),
    getCurrencyBoard: createGetCurrencyBoardHandler(countries, panel, clock),
    getCurrencyPair: createGetCurrencyPairHandler(countries, panel, clock),
    getYieldCurve: createGetYieldCurveHandler(panel, clock),
    getMetricHistory: createGetMetricHistoryHandler(country, indicator, features, history),
    refreshSeries: createRefreshSeriesHandler(country, seriesRepository, unitOfWork, clock),
    ...createMarketHandlers(db, sources, clock),
    ...createSeedHandlers(db, sources, clock),
  });
}
