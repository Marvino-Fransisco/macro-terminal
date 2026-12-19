import type { FeatureObservationInput } from "../../../../domain/feature-observations/feature-observation.entity";

export type SaveFeaturesCriteria = {
  readonly countryId: string;
  readonly features: readonly FeatureObservationInput[];
  readonly requestedAt: Date;
  readonly now: Date;
};
