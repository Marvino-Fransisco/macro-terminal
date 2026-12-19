import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import type { PeriodDate } from "../shared/value-objects/period-date";
import type { Provider } from "../shared/value-objects/provider";

export type ReleaseEvent = BaseEntity & {
  readonly provider: Provider;
  readonly releaseId: string;
  readonly releaseName: string;
  readonly scheduledDate: PeriodDate;
  readonly publishedAt: Date | null;
}

export type ReleaseEventInput = Omit<ReleaseEvent, keyof BaseEntity>;
