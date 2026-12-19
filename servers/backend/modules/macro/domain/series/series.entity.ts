import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import type { Frequency } from "../shared/value-objects/frequency";
import type { Priority } from "./value-objects/priority";
import type { Provider } from "../shared/value-objects/provider";
import type { SeasonalAdjustment } from "../shared/value-objects/seasonal-adjustment";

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
}

export type SeriesInput = Omit<Series, keyof BaseEntity>;
