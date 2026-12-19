import type { FeatureObservationInput } from "../../../../domain/feature-observations/feature-observation.entity";

export type SaveFeaturesCriteria = {
  countryId: string;
  features: FeatureObservationInput[];
  requestedAt: Date;
}
