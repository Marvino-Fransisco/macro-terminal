import type { PositionReportModel } from "../../../../application/common/dtos/params/position-report.model";
import { DATE_LENGTH } from "../../constants/cftc";
import type { CftcReportResponse } from "../dtos/response/cftc-report.response";

export const toPositionReportModel = (row: CftcReportResponse): PositionReportModel => ({
  marketCode: row.cftc_contract_market_code.trim(),
  date: row.report_date_as_yyyy_mm_dd.slice(0, DATE_LENGTH),
  openInterest: row.open_interest_all,
  leveragedNet: row.lev_money_positions_long - row.lev_money_positions_short,
  assetManagerNet: row.asset_mgr_positions_long - row.asset_mgr_positions_short,
});
