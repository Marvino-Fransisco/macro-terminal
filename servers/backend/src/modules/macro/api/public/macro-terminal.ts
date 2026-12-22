import type { GetMetricHistoryRequest } from "../../application/common/dtos/request/get-metric-history.request";
import type { IndicatorGroupResponse } from "../../application/common/dtos/response/indicator-group.response";
import type { RecentChangeResponse } from "../../application/common/dtos/response/recent-change.response";
import type { PolicyStanceResponse } from "../../application/common/dtos/response/policy-stance.response";
import type { MetricHistoryResponse } from "../../application/common/dtos/response/metric-history.response";
import type { RefreshSeriesResponse } from "../../application/common/dtos/response/refresh-series.response";
import type { TerminalResponse } from "../../application/common/dtos/response/terminal.response";
import type { YieldCurveResponse } from "../../application/common/dtos/response/yield-curve.response";

export interface MacroTerminal {
  getTerminalAsync(country: string, signal?: AbortSignal): Promise<TerminalResponse>;
  getIndicatorBoardAsync(country: string, signal?: AbortSignal): Promise<IndicatorGroupResponse[]>;
  getPolicyStanceAsync(signal?: AbortSignal): Promise<PolicyStanceResponse>;
  getRecentChangesAsync(
    days: number | undefined,
    signal?: AbortSignal,
  ): Promise<RecentChangeResponse[]>;
  getYieldCurveAsync(country: string, signal?: AbortSignal): Promise<YieldCurveResponse>;
  getMetricHistoryAsync(
    request: GetMetricHistoryRequest,
    signal?: AbortSignal,
  ): Promise<MetricHistoryResponse>;
  refreshSeriesAsync(country: string, signal?: AbortSignal): Promise<RefreshSeriesResponse>;
}
