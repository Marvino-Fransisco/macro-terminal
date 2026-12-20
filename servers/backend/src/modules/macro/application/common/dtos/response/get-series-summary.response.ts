import type { Series } from "../../../../domain/series/series.entity";

export type GetSeriesSummaryResponse = Pick<
  Series,
  | "id"
  | "provider"
  | "providerSeriesId"
  | "frequency"
  | "unit"
  | "seasonalAdjustment"
  | "methodology"
>;
