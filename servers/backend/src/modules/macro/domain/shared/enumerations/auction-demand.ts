export const AuctionDemand = { strong: "strong", normal: "normal", weak: "weak" } as const;
export type AuctionDemand = (typeof AuctionDemand)[keyof typeof AuctionDemand];
