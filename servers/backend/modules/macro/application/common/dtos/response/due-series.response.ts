import type { Provider } from "../../../../domain/shared/enumerations/provider";

export type DueSeriesResponse = {
  readonly seriesId: string;
  readonly provider: Provider;
};
