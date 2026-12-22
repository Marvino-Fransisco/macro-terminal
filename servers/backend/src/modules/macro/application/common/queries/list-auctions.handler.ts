import { rateAuctions } from "../../../domain/shared/value-objects/treasury-auction";
import { AUCTION_RESULTS_SHOWN, AUCTIONS_UPCOMING_SHOWN } from "../constants/auctions";
import type { AuctionSource } from "../contracts/outbound/auction-source";
import type { AuctionsResponse } from "../dtos/response/auctions.response";

export function createListAuctionsHandler(auctionSource: AuctionSource | undefined) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<AuctionsResponse> {
      if (!auctionSource) {
        return { isAvailable: false, upcoming: [], results: [] };
      }

      const [upcoming, results] = await Promise.all([
        auctionSource.listUpcomingAsync(signal),
        auctionSource.listResultsAsync(signal),
      ]);

      return {
        isAvailable: true,
        upcoming: rateAuctions(upcoming).reverse().slice(0, AUCTIONS_UPCOMING_SHOWN),
        results: rateAuctions(results).slice(0, AUCTION_RESULTS_SHOWN),
      };
    },
  };
}
