import type { createSeedReferencesHandler } from "../../application/countries/commands/seed-references.handler";
import type { createSeedUsSeriesHandler } from "../../application/series/commands/seed-us-series.handler";
import type { createSeedWorldBankSeriesHandler } from "../../application/series/commands/seed-world-bank-series.handler";
import type { createClaimDueSeriesHandler } from "../../application/series/commands/claim-due-series.handler";
import type { createCompareSeriesHandler } from "../../application/series/queries/compare-series.handler";
import type { createComputeFeaturesHandler } from "../../application/feature-observations/commands/compute-features.handler";
import type { createGetCalendarHandler } from "../../application/release-events/queries/get-calendar.handler";
import type { createGetCoverageHandler } from "../../application/series/queries/get-coverage.handler";
import type { createGetOverviewHandler } from "../../application/series/queries/get-overview.handler";
import type { createGetSeriesHandler } from "../../application/series/queries/get-series.handler";
import type { createImportReleaseEventsHandler } from "../../application/release-events/commands/import-release-events.handler";
import type { createIngestSeriesHandler } from "../../application/series/commands/ingest-series.handler";
import type { createListCountriesHandler } from "../../application/countries/queries/list-countries.handler";
import type { createListIndicatorsHandler } from "../../application/indicators/queries/list-indicators.handler";
import type { createListPendingFeatureJobsHandler } from "../../application/feature-observations/queries/list-pending-feature-jobs.handler";
import type { createListProviderFailuresHandler } from "../../application/series/queries/list-provider-failures.handler";
import type { createGetTerminalHandler } from "../../application/common/queries/get-terminal.handler";
import type { createGetMetricHistoryHandler } from "../../application/common/queries/get-metric-history.handler";
import type { createRefreshSeriesHandler } from "../../application/series/commands/refresh-series.handler";
import type { MacroTerminal } from "./macro-terminal";
import type { MacroCatalog } from "./macro-catalog";
import type { MacroData } from "./macro-data";
import type { MacroJobs } from "./macro-jobs";

export function createMacroModule(handlers: {
  readonly listCountries: ReturnType<typeof createListCountriesHandler>;
  readonly listIndicators: ReturnType<typeof createListIndicatorsHandler>;
  readonly getSeries: ReturnType<typeof createGetSeriesHandler>;
  readonly getOverview: ReturnType<typeof createGetOverviewHandler>;
  readonly compareSeries: ReturnType<typeof createCompareSeriesHandler>;
  readonly getCalendar: ReturnType<typeof createGetCalendarHandler>;
  readonly getCoverage: ReturnType<typeof createGetCoverageHandler>;
  readonly claimDueSeries: ReturnType<typeof createClaimDueSeriesHandler>;
  readonly ingestSeries: ReturnType<typeof createIngestSeriesHandler>;
  readonly listPendingFeatureJobs: ReturnType<typeof createListPendingFeatureJobsHandler>;
  readonly computeFeatures: ReturnType<typeof createComputeFeaturesHandler>;
  readonly listProviderFailures: ReturnType<typeof createListProviderFailuresHandler>;
  readonly importReleaseEvents: ReturnType<typeof createImportReleaseEventsHandler>;
  readonly seedReferences: ReturnType<typeof createSeedReferencesHandler>;
  readonly seedUsSeries: ReturnType<typeof createSeedUsSeriesHandler>;
  readonly seedBlsSeries: ReturnType<typeof createSeedUsSeriesHandler>;
  readonly getTerminal: ReturnType<typeof createGetTerminalHandler>;
  readonly getMetricHistory: ReturnType<typeof createGetMetricHistoryHandler>;
  readonly refreshSeries: ReturnType<typeof createRefreshSeriesHandler>;
  readonly seedWorldBankSeries: ReturnType<typeof createSeedWorldBankSeriesHandler>;
}): MacroData & MacroTerminal & MacroJobs & MacroCatalog {
  return {
    listCountriesAsync: (signal) => handlers.listCountries.handleAsync(signal),
    listIndicatorsAsync: (category, signal) =>
      handlers.listIndicators.handleAsync(category, signal),
    getSeriesAsync: (request, signal) => handlers.getSeries.handleAsync(request, signal),
    getOverviewAsync: (country, signal) => handlers.getOverview.handleAsync(country, signal),
    compareSeriesAsync: (request, signal) => handlers.compareSeries.handleAsync(request, signal),
    getCalendarAsync: (request, signal) => handlers.getCalendar.handleAsync(request, signal),
    getCoverageAsync: (signal) => handlers.getCoverage.handleAsync(signal),
    claimDueSeriesAsync: (limit, signal) => handlers.claimDueSeries.handleAsync(limit, signal),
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
    seedWorldBankSeriesAsync: (signal) => handlers.seedWorldBankSeries.handleAsync(signal),
  };
}
