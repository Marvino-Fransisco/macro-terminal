export const BUY_CODE = "P";
export const SELL_CODE = "S";

export const TRADE_KINDS: Readonly<Record<string, string>> = {
  [BUY_CODE]: "Bought on the market",
  [SELL_CODE]: "Sold on the market",
  A: "Award from the company",
  M: "Option exercise",
  F: "Shares withheld for tax",
  G: "Gift",
};

export const OTHER_KIND = "Other";
