import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import type { Frequency } from "../shared/enumerations/frequency";
import type { Priority } from "./value-objects/priority";
import type { Provider } from "../shared/enumerations/provider";
import type { SeasonalAdjustment } from "../shared/enumerations/seasonal-adjustment";

export type Series = BaseEntity & {
  readonly indicatorId: string;
  readonly countryId: string;
  readonly provider: Provider;
  readonly providerSeriesId: string;
  readonly priority: Priority;
  readonly frequency: Frequency;
  readonly unit: string;
  readonly seasonalAdjustment: SeasonalAdjustment;
  readonly redistributable: boolean;
  readonly isActive: boolean;
  readonly lastPolledAt: Date | null;
  readonly nextPollAt: Date;
  readonly providerLastUpdatedAt: Date | null;
  readonly providerReleaseId: string | null;
  readonly methodology: string;
};

export type SeriesInput = Pick<
  Series,
  | "indicatorId"
  | "countryId"
  | "provider"
  | "providerSeriesId"
  | "priority"
  | "frequency"
  | "unit"
  | "seasonalAdjustment"
  | "methodology"
> &
  Partial<Pick<Series, "providerLastUpdatedAt" | "providerReleaseId">>;

export function rescheduleSeries(series: Series, nextPollAt: Date, now: Date): Series {
  return { ...series, nextPollAt, updatedAt: now };
}

export function createSeries(id: string, input: SeriesInput, now: Date): Series {
  return {
    providerLastUpdatedAt: null,
    providerReleaseId: null,
    ...input,
    id,
    redistributable: false,
    isActive: true,
    lastPolledAt: null,
    nextPollAt: now,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
  };
}
