import type { Provider } from "../../../../domain/shared/enumerations/provider";
import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type ProviderReleaseModel = {
  readonly provider: Provider;
  readonly releaseId: string;
  readonly releaseName: string;
  readonly scheduledDate: PeriodDate;
  readonly publishedAt: Date | null;
};
