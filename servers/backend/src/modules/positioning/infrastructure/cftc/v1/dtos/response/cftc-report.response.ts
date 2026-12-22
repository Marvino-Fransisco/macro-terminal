import z from "zod";

export const cftcReportResponseSchema = z.object({
  cftc_contract_market_code: z.string(),
  report_date_as_yyyy_mm_dd: z.string(),
  open_interest_all: z.coerce.number(),
  lev_money_positions_long: z.coerce.number(),
  lev_money_positions_short: z.coerce.number(),
  asset_mgr_positions_long: z.coerce.number(),
  asset_mgr_positions_short: z.coerce.number(),
});

export type CftcReportResponse = z.infer<typeof cftcReportResponseSchema>;
