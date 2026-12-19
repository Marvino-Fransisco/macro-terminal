import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import { type Name } from "@/shared-kernel/domain/value-objects/name";
import { type IndicatorCode } from "./value-objects/indicator-code";
import type { Category } from "./value-objects/category";
import type { Frequency } from "../shared/value-objects/frequency";
import type { SeasonalAdjustment } from "../shared/value-objects/seasonal-adjustment";

export type Indicator = BaseEntity & {
  readonly code: IndicatorCode;
  readonly name: Name;
  readonly category: Category;
  readonly unit: string;
  readonly frequency: Frequency;
  readonly seasonalAdjustment: SeasonalAdjustment;
  readonly description: string;
}

export type IndicatorInput = Omit<Indicator, keyof BaseEntity>;
