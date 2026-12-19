import type { SaveFeaturesCriteria } from "../../dtos/params/save-features.criteria";

export interface FeatureStore {
  saveAsync(criteria: SaveFeaturesCriteria, signal?: AbortSignal): Promise<void>;
}
