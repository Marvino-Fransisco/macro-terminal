export type Auction = {
  auctionDate: string;
  issueDate: string;
  kind: string;
  term: string;
  isReopening: boolean;
  amount: number | null;
  yield: number | null;
  bidToCover: number | null;
  usualBidToCover: number | null;
  demand: "strong" | "normal" | "weak" | null;
};
export type Auctions = { isAvailable: boolean; upcoming: Auction[]; results: Auction[] };
export type PriceMove = {
  code: string;
  name: string;
  decimals: number;
  periodDate: string | null;
  value: number | null;
  dayChange: number | null;
  monthChange: number | null;
  quarterChange: number | null;
  yearChange: number | null;
  againstAverage: number | null;
};
