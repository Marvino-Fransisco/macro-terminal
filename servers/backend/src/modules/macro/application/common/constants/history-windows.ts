import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";

export const INDICATOR_HISTORY_DAYS = 1100;
export const GAUGE_HISTORY_DAYS = 400;
export const TREND_POINTS = 26;
export const TREND_DAYS = 730;
export const DAYS_IN_YEAR = 365;
export const RECENT_CHANGE_DAYS = 7;
export const MAX_RECENT_CHANGE_DAYS = 60;
export const MAX_YEAR_AGO_DAYS = 400;
export const FIRST_DAY_TEXT = "1900-01-01";
export const FIRST_DAY = createPeriodDate(FIRST_DAY_TEXT);
