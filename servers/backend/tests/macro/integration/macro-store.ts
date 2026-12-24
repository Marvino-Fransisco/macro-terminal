import { composeMacroModule } from "@/modules/macro/infrastructure/macro.registration";
import { createFeatureHistoryQuery } from "@/modules/macro/infrastructure/postgresql/feature-observations/queries/feature-history.query";
import { createPendingFeatureJobsQuery } from "@/modules/macro/infrastructure/postgresql/feature-observations/queries/pending-feature-jobs.query";
import { createDrizzleFeatureStore } from "@/modules/macro/infrastructure/postgresql/feature-observations/repositories/drizzle-feature-store";
import { createListCountriesQuery } from "@/modules/macro/infrastructure/postgresql/countries/queries/list-countries.query";
import { createListIndicatorsQuery } from "@/modules/macro/infrastructure/postgresql/indicators/queries/list-indicators.query";
import { createVintagesQuery } from "@/modules/macro/infrastructure/postgresql/observations/queries/vintages.query";
import { createReleaseCalendarQuery } from "@/modules/macro/infrastructure/postgresql/release-events/queries/release-calendar.query";
import { createReleaseEventRepository } from "@/modules/macro/infrastructure/postgresql/release-events/repositories/release-event-repository";
import { createProviderFailuresQuery } from "@/modules/macro/infrastructure/postgresql/series/queries/provider-failures.query";
import { createSeriesCoverageQuery } from "@/modules/macro/infrastructure/postgresql/series/queries/series-coverage.query";
import { createSeriesHistoryQuery } from "@/modules/macro/infrastructure/postgresql/series/queries/series-history.query";
import { createDrizzleIngestionLog } from "@/modules/macro/infrastructure/postgresql/series/repositories/drizzle-ingestion-log";
import { createSeriesRepository } from "@/modules/macro/infrastructure/postgresql/series/repositories/series-repository";
import type { MacroDataProviderResolver } from "@/modules/macro/application/common/contracts/outbound/macro-data-provider-resolver";
import { marketSources } from "./market-sources";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";

const unusedResolver: MacroDataProviderResolver = () => {
  throw new Error("No provider is expected in this test");
};

export function createMacroStore(db: Database) {
  return {
    log: createDrizzleIngestionLog(db),
    series: createSeriesRepository(db),
    releases: createReleaseEventRepository(db),
    features: createDrizzleFeatureStore(db),
    history: createSeriesHistoryQuery(db),
    vintages: createVintagesQuery(db),
    featureHistory: createFeatureHistoryQuery(db),
    pendingJobs: createPendingFeatureJobsQuery(db),
    failures: createProviderFailuresQuery(db),
    coverage: createSeriesCoverageQuery(db),
    calendar: createReleaseCalendarQuery(db),
    countries: createListCountriesQuery(db),
    indicators: createListIndicatorsQuery(db),
    module: (resolve = unusedResolver, now = () => new Date()) =>
      composeMacroModule(
        db,
        { ...marketSources, resolve, countrySource: { fetchCountriesAsync: async () => [] } },
        { now },
      ),
  };
}

export type MacroStore = ReturnType<typeof createMacroStore>;
