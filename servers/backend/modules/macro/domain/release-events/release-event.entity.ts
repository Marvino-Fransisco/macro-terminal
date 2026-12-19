import type { Entity } from "@/shared-kernel/domain/entities/base-entity";
import type { PeriodDate } from "../shared/value-objects/period-date";
import type { Provider } from "../shared/value-objects/provider";

export type ReleaseEvent = Entity & {
  provider: Provider;
  releaseId: string;
  releaseName: string;
  scheduledDate: PeriodDate;
  publishedAt: Date | null;
}

export type ReleaseEventInput = Omit<ReleaseEvent, keyof Entity>;
