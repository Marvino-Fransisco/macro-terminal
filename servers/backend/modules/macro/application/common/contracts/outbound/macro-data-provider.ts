import type { FetchObservationsRequest } from "../../dtos/request/fetch-observations.request";
import type { ProviderSeriesMetadataResponse } from "../../dtos/response/provider-series-metadata.response";
import type { ReleaseEventInput } from "../../../../domain/release-events/release-event.entity";
import type { Point } from "../../../../domain/shared/value-objects/point";

export interface MacroDataProvider {
  fetchObservationsAsync(request: FetchObservationsRequest, signal?: AbortSignal): Promise<Point[]>;
  fetchSeriesMetadataAsync(providerSeriesId: string, signal?: AbortSignal): Promise<ProviderSeriesMetadataResponse>;
  fetchReleaseEventsAsync?(from: string, to: string, signal?: AbortSignal): Promise<ReleaseEventInput[]>;
}
