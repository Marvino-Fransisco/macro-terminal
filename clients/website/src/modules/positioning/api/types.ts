export type TraderGroup = { net: number; change: number | null; index: number | null };
export type Position = {
  currency: string;
  name: string;
  reportDate: string;
  openInterest: number;
  leveraged: TraderGroup;
  assetManagers: TraderGroup;
  history: { date: string; net: number }[];
};
