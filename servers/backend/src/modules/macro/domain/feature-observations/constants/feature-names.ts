export const REVISION_FEATURE = "revision";
export const COMMON_FEATURES = [
  "yoy",
  "diff_1",
  "ma_3",
  "ma_12",
  "zscore_120",
  "percentile",
] as const;
export const MONTHLY_FEATURES = ["mom", "ann_3m", "ann_6m"] as const;
export const QUARTERLY_FEATURES = ["qoq", "qoq_ann"] as const;
export const NET_LIQUIDITY = "NET_LIQUIDITY";
export const TRANSFORM_MARK = ":";
export const OUTPUT_GAP = "OUTPUT_GAP";
export const GDP_REAL = "GDP_REAL";
export const GDP_POTENTIAL = "GDP_POTENTIAL";
