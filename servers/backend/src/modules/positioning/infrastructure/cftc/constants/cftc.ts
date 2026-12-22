export const REPORT_PATH = "/resource/gpe5-46if.json";
export const REPORT_LIFETIME_MS = 21_600_000;
export const REPORT_RETRY_MS = 600_000;
export const REPORT_COLUMNS = [
  "cftc_contract_market_code",
  "report_date_as_yyyy_mm_dd",
  "open_interest_all",
  "lev_money_positions_long",
  "lev_money_positions_short",
  "asset_mgr_positions_long",
  "asset_mgr_positions_short",
].join(",");
export const DATE_LENGTH = 10;
