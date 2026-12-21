import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import { type Name } from "@/shared-kernel/domain/value-objects/name";
import { type IndicatorCode } from "./value-objects/indicator-code";
import type { Category } from "./enumerations/category";
import type { Frequency } from "../shared/enumerations/frequency";
import type { SeasonalAdjustment } from "../shared/enumerations/seasonal-adjustment";

export type Indicator = BaseEntity & {
  readonly code: IndicatorCode;
  readonly name: Name;
  readonly category: Category;
  readonly unit: string;
  readonly frequency: Frequency;
  readonly seasonalAdjustment: SeasonalAdjustment;
  readonly description: string;
};

export type IndicatorInput = Omit<Indicator, keyof BaseEntity>;

export { INDICATORS } from "./constants/indicators";

export function createIndicator(id: string, input: IndicatorInput, now: Date): Indicator {
  return { ...input, id, createdAt: now, updatedAt: now, deletedAt: null };
}
