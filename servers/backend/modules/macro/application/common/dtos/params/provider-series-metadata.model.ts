import type { Frequency } from "../../../../domain/shared/enumerations/frequency";
import type { SeasonalAdjustment } from "../../../../domain/shared/enumerations/seasonal-adjustment";

export type ProviderSeriesMetadataModel = {
  id: string;
  title: string;
  unit: string;
  frequency: Frequency;
  seasonalAdjustment: SeasonalAdjustment;
  notes: string;
  lastUpdated: Date | null;
  releaseId: string | null;
};
