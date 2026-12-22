export type Tone = "good" | "neutral" | "bad";
export type Point = { periodDate: string; value: number };
export type Metric = { code: string; name: string; unit: string; decimals: number };
export type Reading = Metric & { latest: Point | null };
export type Range = { atLeast?: number; below?: number };
export type Band = { from: number | null; label: string; tone: Tone; meaning: string };
export type Signal = {
  reading: Reading;
  compare: Reading | null;
  formula: string;
  bands: Band[];
  bandsApplyToValue: boolean;
  current: Band | null;
};
export type BranchKind = "base" | "up" | "down";
export type Outlook = {
  reading: Reading;
  name: string;
  lean: "up" | "down" | "flat";
  reason: string;
  branches: (Range & { kind: BranchKind; outcome: string })[];
  current: BranchKind | null;
};
export type BranchState = "met" | "unmet" | "judgement" | "no-data";
export type Branch = { state: BranchState; conditions: (Range & { reading: Reading })[] };
export type Thesis = Branch & {
  title: string;
  claim: string;
  drivers: Reading[];
  antitheses: (Branch & { trigger: string; outcome: string })[];
  watch: string;
  analog: string;
};
export type Market = {
  code: string;
  name: string;
  tilt: { score: number; label: string; effects: { market: string; weight: number; reason: string }[] };
  prices: Reading[];
  theses: Thesis[];
};
export type Terminal = {
  signals: Signal[];
  outlooks: Outlook[];
  outlooksReviewedOn: string;
  markets: Market[];
  refresh: { total: number; waiting: number; isCalculating: boolean; lastPolledAt: string | null };
  attributions: { provider: string; notice: string }[];
};
export type YieldCurveLine = { name: string; asOf: string | null; points: { maturity: string; value: number }[] };
export type YieldCurve = { lines: YieldCurveLine[] };
export type IndicatorReading = Reading & {
  previous: Point | null;
  yearAgo: Point | null;
  upIs: Tone;
  meaning: string;
  trend: Point[];
};
export type IndicatorGroup = { name: string; indicators: IndicatorReading[] };
export type GaugePart = Omit<Metric, "name"> & {
  key: string;
  name: string;
  weight: number;
  point: Point | null;
  vote: number | null;
  reason: string | null;
};
export type Gauge = { score: number | null; band: Band | null; parts: GaugePart[] };
export type PolicyStance = { gauge: Gauge; rate: Reading; nextMeeting: string | null; projections: Point[] };
export type MetricHistory = { metric: Metric; observations: Point[] };
export type RecentChange = { updatedOn: string; group: string; indicator: IndicatorReading };
