import type { GaugeMeasure } from "../../../domain/feature-observations/value-objects/gauge";

export const LEVEL: GaugeMeasure = { kind: "level" };

const CHANGE = "change";

export const HALF_YEAR_CHANGE: GaugeMeasure = { kind: CHANGE, days: 182 };
export const QUARTER_CHANGE: GaugeMeasure = { kind: CHANGE, days: 91 };
export const YEAR_DRAWDOWN: GaugeMeasure = { kind: "drawdown", days: 365 };
export const LONG_TREND: GaugeMeasure = { kind: "trend", observations: 200 };
export const HALF_YEAR_WEEKLY_TREND: GaugeMeasure = { kind: "trend", observations: 26 };
export const YEAR_MONTHLY_TREND: GaugeMeasure = { kind: "trend", observations: 12 };
