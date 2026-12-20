export type CompareSeriesRequest = {
  readonly indicator: string;
  readonly countries: readonly string[];
  readonly from?: string | undefined;
  readonly to?: string | undefined;
};
