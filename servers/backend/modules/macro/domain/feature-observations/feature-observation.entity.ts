import type { Entity } from "@/shared-kernel/domain/entities/base-entity";
import type { FeatureCode } from "./value-objects/feature-code";
import type { Point } from "../shared/value-objects/point";

export type FeatureObservation = Entity & Point & {
  countryId: string;
  featureCode: FeatureCode;
  sourceSeriesIds: string[];
  computedAt: Date;
}

export type FeatureObservationInput = Omit<FeatureObservation, keyof Entity>;
