import type { Indicator } from "../../../../domain/indicators/indicator.entity";
import type { CalendarResponse } from "../../dtos/response/calendar.response";
import type { CompareResponse } from "../../dtos/response/compare.response";
import type { CountryCoverageResponse } from "../../dtos/response/country-coverage.response";
import type { GetSeriesRequest } from "../../dtos/request/get-series.request";
import type { GetSeriesResponse } from "../../dtos/response/get-series.response";
import type { OverviewResponse } from "../../dtos/response/overview.response";

export interface MacroUseCase {
  getSeries(request: GetSeriesRequest): Promise<GetSeriesResponse | undefined>;
  countries(): Promise<CountryCoverageResponse[]>;
  indicators(category?: string): Promise<Indicator[]>;
  overview(country: string): Promise<OverviewResponse>;
  compare(indicator: string, countries: string[], from?: string, to?: string): Promise<CompareResponse | undefined>;
  calendar(from: string, to: string, country?: string): Promise<CalendarResponse>;
}
