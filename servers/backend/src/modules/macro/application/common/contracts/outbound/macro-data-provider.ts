import type { Point } from "../../../../domain/shared/value-objects/point";
import type { FetchObservationsCriteria } from "../../dtos/params/fetch-observations.criteria";
import type { ProviderReleaseModel } from "../../dtos/params/provider-release.model";
import type { ProviderSeriesMetadataModel } from "../../dtos/params/provider-series-metadata.model";

export interface MacroDataProvider {
  fetchObservationsAsync(
    criteria: FetchObservationsCriteria,
    signal?: AbortSignal,
  ): Promise<Point[]>;
  fetchSeriesMetadataAsync(
    providerSeriesId: string,
    signal?: AbortSignal,
  ): Promise<ProviderSeriesMetadataModel>;
  fetchReleaseEventsAsync?(
    from: string,
    to: string,
    signal?: AbortSignal,
  ): Promise<ProviderReleaseModel[]>;
}
