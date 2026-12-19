import type { Provider } from "../../shared/enumerations/provider";

export type SeriesSource = {
  readonly provider: Provider;
  readonly priority: number;
  readonly entries: readonly { readonly code: string; readonly providerSeriesId: string }[];
};
