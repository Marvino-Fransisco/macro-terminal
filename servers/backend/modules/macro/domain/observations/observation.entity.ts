import type { Entity } from "@/shared-kernel/domain/entities/base-entity";
import type { PeriodDate } from "../shared/value-objects/period-date";
import type { Point } from "../shared/value-objects/point";

export type Observation = Entity & Point & {
  seriesId: string;
  realtimeStart: PeriodDate;
}

export type ObservationInput = Omit<Observation, keyof Entity>;
