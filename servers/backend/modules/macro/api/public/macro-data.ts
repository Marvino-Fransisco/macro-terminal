import type { CompareSeriesRequest } from "../../application/common/dtos/request/compare-series.request";
import type { GetCalendarRequest } from "../../application/common/dtos/request/get-calendar.request";
import type { GetSeriesRequest } from "../../application/common/dtos/request/get-series.request";
import type { CalendarResponse } from "../../application/common/dtos/response/calendar.response";
import type { CompareResponse } from "../../application/common/dtos/response/compare.response";
import type { CountryCoverageResponse } from "../../application/common/dtos/response/country-coverage.response";
import type { CoverageRowResponse } from "../../application/common/dtos/response/coverage-row.response";
import type { GetSeriesResponse } from "../../application/common/dtos/response/get-series.response";
import type { IndicatorResponse } from "../../application/common/dtos/response/indicator.response";
import type { OverviewResponse } from "../../application/common/dtos/response/overview.response";

export interface MacroData {
  listCountriesAsync(signal?: AbortSignal): Promise<CountryCoverageResponse[]>;
  listIndicatorsAsync(category?: string, signal?: AbortSignal): Promise<IndicatorResponse[]>;
  getSeriesAsync(request: GetSeriesRequest, signal?: AbortSignal): Promise<GetSeriesResponse>;
  getOverviewAsync(country: string, signal?: AbortSignal): Promise<OverviewResponse>;
  compareSeriesAsync(request: CompareSeriesRequest, signal?: AbortSignal): Promise<CompareResponse>;
  getCalendarAsync(request: GetCalendarRequest, signal?: AbortSignal): Promise<CalendarResponse>;
  getCoverageAsync(signal?: AbortSignal): Promise<CoverageRowResponse[]>;
}
