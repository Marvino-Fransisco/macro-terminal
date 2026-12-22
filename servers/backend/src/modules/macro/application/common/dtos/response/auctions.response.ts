import type { AuctionResponse } from "./auction.response";

export type AuctionsResponse = {
  readonly isAvailable: boolean;
  readonly upcoming: readonly AuctionResponse[];
  readonly results: readonly AuctionResponse[];
};
