import type { ScreenerRowResponse } from "./screener-row.response";

export type ScreenerResponse = {
  readonly isConnected: boolean;
  readonly rows: readonly ScreenerRowResponse[];
};
