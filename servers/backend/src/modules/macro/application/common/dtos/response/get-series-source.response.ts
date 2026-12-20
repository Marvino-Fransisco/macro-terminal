import type { Series } from "../../../../domain/series/series.entity";

export type GetSeriesSourceResponse = Pick<
  Series,
  "providerSeriesId" | "provider" | "unit" | "methodology"
> & {
  seriesId: string;
};
