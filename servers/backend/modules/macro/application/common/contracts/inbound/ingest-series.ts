import type { Series } from "../../../../domain/series/series.entity";
import type { IngestSeriesRequest } from "../../dtos/request/ingest-series.request";
import type { IngestSeriesResponse } from "../../dtos/response/ingest-series.response";

export type IngestSeriesUseCase = (series: Series, range?: IngestSeriesRequest) => Promise<IngestSeriesResponse>;
