import type { Provider } from "../../../../domain/shared/value-objects/provider";

export type DueSeriesResponse = {
  readonly seriesId: string;
  readonly provider: Provider;
};
