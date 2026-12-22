import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";
import type { FirstReleaseModel } from "../../dtos/params/first-release.model";

export interface ReleaseHistorySource {
  listFirstReleasesAsync(
    providerSeriesId: string,
    signal?: AbortSignal,
  ): Promise<readonly FirstReleaseModel[]>;
  listReleaseDatesAsync(releaseId: string, signal?: AbortSignal): Promise<readonly PeriodDate[]>;
}
