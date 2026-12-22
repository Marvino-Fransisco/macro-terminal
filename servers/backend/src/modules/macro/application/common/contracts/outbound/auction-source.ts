import type { TreasuryAuction } from "../../../../domain/shared/value-objects/treasury-auction";

export interface AuctionSource {
  listUpcomingAsync(signal?: AbortSignal): Promise<readonly TreasuryAuction[]>;
  listResultsAsync(signal?: AbortSignal): Promise<readonly TreasuryAuction[]>;
}
