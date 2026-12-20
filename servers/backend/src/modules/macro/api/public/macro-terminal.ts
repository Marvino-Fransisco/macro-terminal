import type { GetMetricHistoryRequest } from "../../application/common/dtos/request/get-metric-history.request";
import type { MetricHistoryResponse } from "../../application/common/dtos/response/metric-history.response";
import type { RefreshSeriesResponse } from "../../application/common/dtos/response/refresh-series.response";
import type { TerminalResponse } from "../../application/common/dtos/response/terminal.response";

export interface MacroTerminal {
  getTerminalAsync(country: string, signal?: AbortSignal): Promise<TerminalResponse>;
  getMetricHistoryAsync(
    request: GetMetricHistoryRequest,
    signal?: AbortSignal,
  ): Promise<MetricHistoryResponse>;
  refreshSeriesAsync(country: string, signal?: AbortSignal): Promise<RefreshSeriesResponse>;
}
