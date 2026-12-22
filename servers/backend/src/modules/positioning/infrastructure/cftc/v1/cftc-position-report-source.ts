import { createTimedCache } from "@/platform/caching/timed-cache";
import {
  createProviderHttpClient,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { POSITIONING_MARKETS, WEEKS_SHOWN } from "../../../application/common/constants/markets";
import type { PositionReportSource } from "../../../application/common/contracts/outbound/position-report-source";
import {
  REPORT_COLUMNS,
  REPORT_LIFETIME_MS,
  REPORT_PATH,
  REPORT_RETRY_MS,
} from "../constants/cftc";
import { cftcReportResponseSchema } from "./dtos/response/cftc-report.response";
import { toPositionReportModel } from "./mappers/cftc-report.mapper";

export function createCftcPositionReportSource(
  baseUrl: string,
  clock: Clock,
  http: ProviderHttpClient = createProviderHttpClient({ clock }),
): PositionReportSource {
  const codes = POSITIONING_MARKETS.map(({ code }) => `'${code}'`).join(",");

  const cache = createTimedCache(
    async () => {
      const url = new URL(REPORT_PATH, baseUrl);

      url.search = new URLSearchParams({
        $select: REPORT_COLUMNS,
        $where: `cftc_contract_market_code in(${codes})`,
        $order: "report_date_as_yyyy_mm_dd DESC",
        $limit: String(POSITIONING_MARKETS.length * WEEKS_SHOWN),
      }).toString();

      return cftcReportResponseSchema
        .array()
        .parse(await http.jsonAsync(url))
        .map(toPositionReportModel);
    },
    REPORT_LIFETIME_MS,
    REPORT_RETRY_MS,
    clock,
  );

  return { listReportsAsync: () => cache.getAsync() };
}
