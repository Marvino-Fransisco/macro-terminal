import type { ComputeFeaturesRequest } from "../../application/common/dtos/request/compute-features.request";
import type { GetCalendarRequest } from "../../application/common/dtos/request/get-calendar.request";
import type { IngestSeriesRequest } from "../../application/common/dtos/request/ingest-series.request";
import type { DueSeriesResponse } from "../../application/common/dtos/response/due-series.response";
import type { FeatureJobResponse } from "../../application/common/dtos/response/feature-job.response";
import type { IngestSeriesResponse } from "../../application/common/dtos/response/ingest-series.response";
import type { ProviderFailureResponse } from "../../application/common/dtos/response/provider-failure.response";

export interface MacroJobs {
  claimDueSeriesAsync(
    limit: number,
    provider: DueSeriesResponse["provider"],
    signal?: AbortSignal,
  ): Promise<DueSeriesResponse[]>;
  ingestSeriesAsync(
    request: IngestSeriesRequest,
    signal?: AbortSignal,
  ): Promise<IngestSeriesResponse>;
  listPendingFeatureJobsAsync(limit: number, signal?: AbortSignal): Promise<FeatureJobResponse[]>;
  computeFeaturesAsync(request: ComputeFeaturesRequest, signal?: AbortSignal): Promise<number>;
  listProviderFailuresAsync(signal?: AbortSignal): Promise<ProviderFailureResponse[]>;
  importReleaseEventsAsync(
    provider: string,
    request: GetCalendarRequest,
    signal?: AbortSignal,
  ): Promise<number>;
}
