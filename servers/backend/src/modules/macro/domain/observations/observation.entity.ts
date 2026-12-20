import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../shared/errors/macro.error";
import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import type { PeriodDate } from "../shared/value-objects/period-date";
import { toPoint, type Point } from "../shared/value-objects/point";

export type Observation = BaseEntity &
  Point & {
    readonly seriesId: string;
    readonly realtimeStart: PeriodDate;
  };

export type ObservationInput = Omit<Observation, keyof BaseEntity>;

export function createRevisions(
  seriesId: string,
  latest: readonly Observation[],
  points: readonly Point[],
  realtimeStart: PeriodDate,
): ObservationInput[] {
  const known = new Map(latest.map((observation) => [observation.periodDate, observation]));

  return points.flatMap((point) => {
    const previous = known.get(point.periodDate);

    if (previous?.value === point.value) {
      return [];
    }

    if (previous && previous.realtimeStart >= realtimeStart) {
      throw new ErrorException(MacroError.sameDayRevision).with({
        seriesId,
        period: point.periodDate,
      });
    }

    return [{ ...toPoint(point), seriesId, realtimeStart }];
  });
}

export function createObservation(id: string, input: ObservationInput, now: Date): Observation {
  return { ...input, id, createdAt: now, updatedAt: now, deletedAt: null };
}
