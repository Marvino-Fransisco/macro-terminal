import type { Frequency } from "../../../../domain/shared/value-objects/frequency";
import type { SeasonalAdjustment } from "../../../../domain/shared/value-objects/seasonal-adjustment";

export type ProviderSeriesMetadataResponse = {
  id: string;
  title: string;
  unit: string;
  frequency: Frequency;
  seasonalAdjustment: SeasonalAdjustment;
  notes: string;
  lastUpdated: Date | null;
  releaseId: string | null;
}
