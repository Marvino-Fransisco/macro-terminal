import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import type { FeatureCode } from "./value-objects/feature-code";
import type { Point } from "../shared/value-objects/point";

export type FeatureObservation = BaseEntity & Point & {
  readonly countryId: string;
  readonly featureCode: FeatureCode;
  readonly sourceSeriesIds: string[];
  readonly computedAt: Date;
}

export type FeatureObservationInput = Omit<FeatureObservation, keyof BaseEntity>;
