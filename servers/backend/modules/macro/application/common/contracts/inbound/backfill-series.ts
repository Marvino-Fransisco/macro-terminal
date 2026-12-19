import type { IngestSeriesResponse } from "../../dtos/response/ingest-series.response";

export type BackfillSeriesUseCase = (seriesId: string, from: string, to: string) => Promise<IngestSeriesResponse>;
