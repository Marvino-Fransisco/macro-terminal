import { DEMAND_MARGIN, DEMAND_SAMPLE, MIN_DEMAND_SAMPLE } from "../constants/auction-demand";
import { AuctionDemand } from "../enumerations/auction-demand";

export type TreasuryAuction = {
  readonly auctionDate: string;
  readonly issueDate: string;
  readonly kind: string;
  readonly term: string;
  readonly isReopening: boolean;
  readonly amount: number | null;
  readonly yield: number | null;
  readonly bidToCover: number | null;
};

export type RatedAuction = TreasuryAuction & {
  readonly usualBidToCover: number | null;
  readonly demand: AuctionDemand | null;
};

export function rateAuctions(auctions: readonly TreasuryAuction[]): RatedAuction[] {
  const sorted = [...auctions].sort((a, b) => b.auctionDate.localeCompare(a.auctionDate));

  return sorted.map((auction, index) => {
    const earlier = sorted
      .slice(index + 1)
      .filter(({ kind, term }) => kind === auction.kind && term === auction.term)
      .flatMap(({ bidToCover }) => (bidToCover === null ? [] : [bidToCover]))
      .slice(0, DEMAND_SAMPLE);

    if (auction.bidToCover === null || earlier.length < MIN_DEMAND_SAMPLE) {
      return { ...auction, usualBidToCover: null, demand: null };
    }

    const usual = earlier.reduce((sum, value) => sum + value, 0) / earlier.length;
    const gap = auction.bidToCover / usual - 1;

    return {
      ...auction,
      usualBidToCover: usual,
      demand:
        gap >= DEMAND_MARGIN
          ? AuctionDemand.strong
          : gap <= -DEMAND_MARGIN
            ? AuctionDemand.weak
            : AuctionDemand.normal,
    };
  });
}
