import type { Entity } from "@/shared-kernel/domain/entities/base-entity";
import type { Frequency } from "../shared/value-objects/frequency";
import type { Priority } from "./value-objects/priority";
import type { Provider } from "../shared/value-objects/provider";
import type { SeasonalAdjustment } from "../shared/value-objects/seasonal-adjustment";

export type Series = Entity & {
  indicatorId: string;
  countryId: string;
  provider: Provider;
  providerSeriesId: string;
  priority: Priority;
  frequency: Frequency;
  unit: string;
  seasonalAdjustment: SeasonalAdjustment;
  redistributable: boolean;
  isActive: boolean;
  lastPolledAt: Date | null;
  nextPollAt: Date;
  providerLastUpdatedAt: Date | null;
  providerReleaseId: string | null;
  methodology: string;
}

export type SeriesInput = Omit<Series, keyof Entity>;
