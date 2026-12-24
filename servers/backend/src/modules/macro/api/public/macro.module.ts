import type { MacroApi } from "./macro-api";
import type { MacroHandlers } from "../../application/common/contracts/inbound/macro-handlers";

export function createMacroModule(handlers: MacroHandlers): MacroApi {
  return {
    listCountriesAsync: (signal) => handlers.listCountries.handleAsync(signal),
    listIndicatorsAsync: (category, signal) =>
      handlers.listIndicators.handleAsync(category, signal),
    getSeriesAsync: (request, signal) => handlers.getSeries.handleAsync(request, signal),
    getOverviewAsync: (country, signal) => handlers.getOverview.handleAsync(country, signal),
    compareSeriesAsync: (request, signal) => handlers.compareSeries.handleAsync(request, signal),
    getCalendarAsync: (request, signal) => handlers.getCalendar.handleAsync(request, signal),
    getCoverageAsync: (signal) => handlers.getCoverage.handleAsync(signal),
    claimDueSeriesAsync: (limit, provider, signal) =>
      handlers.claimDueSeries.handleAsync(limit, provider, signal),
    ingestSeriesAsync: (request, signal) => handlers.ingestSeries.handleAsync(request, signal),
    listPendingFeatureJobsAsync: (limit, signal) =>
      handlers.listPendingFeatureJobs.handleAsync(limit, signal),
    computeFeaturesAsync: (request, signal) =>
      handlers.computeFeatures.handleAsync(request, signal),
    listProviderFailuresAsync: (signal) => handlers.listProviderFailures.handleAsync(signal),
    importReleaseEventsAsync: (provider, request, signal) =>
      handlers.importReleaseEvents.handleAsync(provider, request, signal),
    seedReferencesAsync: (signal) => handlers.seedReferences.handleAsync(signal),
    seedUsSeriesAsync: (signal) => handlers.seedUsSeries.handleAsync(signal),
    seedBlsSeriesAsync: (signal) => handlers.seedBlsSeries.handleAsync(signal),
    getTerminalAsync: (country, signal) => handlers.getTerminal.handleAsync(country, signal),
    getMetricHistoryAsync: (request, signal) =>
      handlers.getMetricHistory.handleAsync(request, signal),
    refreshSeriesAsync: (country, signal) => handlers.refreshSeries.handleAsync(country, signal),
    getCurrencyBoardAsync: (signal) => handlers.getCurrencyBoard.handleAsync(signal),
    getCurrencyPairAsync: (request, signal) =>
      handlers.getCurrencyPair.handleAsync(request, signal),
    getIndicatorBoardAsync: (country, signal) =>
      handlers.getIndicatorBoard.handleAsync(country, signal),
    getPolicyStanceAsync: (signal) => handlers.getPolicyStance.handleAsync(signal),
    getStockWeatherAsync: (signal) => handlers.getStockWeather.handleAsync(signal),
    getSectorPlaybookAsync: (signal) => handlers.getSectorPlaybook.handleAsync(signal),
    getReleaseReactionsAsync: (signal) => handlers.getReleaseReactions.handleAsync(signal),
    getValuationAsync: (signal) => handlers.getValuation.handleAsync(signal),
    getMarketWeatherAsync: (market, signal) =>
      handlers.getMarketWeather.handleAsync(market, signal),
    getPriceMovesAsync: (group, signal) => handlers.getPriceMoves.handleAsync(group, signal),
    listAuctionsAsync: (signal) => handlers.listAuctions.handleAsync(signal),
    getMarketMoodAsync: (signal) => handlers.getMarketMood.handleAsync(signal),
    getRecentChangesAsync: (days, signal) => handlers.getRecentChanges.handleAsync(days, signal),
    getYieldCurveAsync: (country, signal) => handlers.getYieldCurve.handleAsync(country, signal),
    seedGlobalSeriesAsync: (signal) => handlers.seedGlobalSeries.handleAsync(signal),
    seedOecdSeriesAsync: (signal) => handlers.seedOecdSeries.handleAsync(signal),
    seedTreasurySeriesAsync: (signal) => handlers.seedTreasurySeries.handleAsync(signal),
    seedWorldBankSeriesAsync: (signal) => handlers.seedWorldBankSeries.handleAsync(signal),
  };
}
