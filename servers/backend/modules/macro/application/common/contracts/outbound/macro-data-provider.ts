import type { FetchObservationsRequest } from "../../dtos/request/fetch-observations.request";
import type { ProviderSeriesMetadataResponse } from "../../dtos/response/provider-series-metadata.response";
import type { ReleaseEventInput } from "../../../../domain/release-events/release-event.entity";
import type { Point } from "../../../../domain/shared/value-objects/point";

export interface MacroDataProvider {
  fetchObservations(request: FetchObservationsRequest): Promise<Point[]>;
  fetchSeriesMetadata(providerSeriesId: string): Promise<ProviderSeriesMetadataResponse>;
  fetchReleaseEvents?(from: string, to: string): Promise<ReleaseEventInput[]>;
}
