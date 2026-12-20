import type { ProviderHttpClient } from "@/platform/fetching/provider-http-client";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { ProviderError } from "../../../application/common/errors/provider.error";
import type { Point } from "../../../domain/shared/value-objects/point";
import { SUCCEEDED } from "../constants/bls";
import { blsSeriesResponseSchema } from "./dtos/response/bls-series.response";
import { toMonthlyPoints } from "./mappers/bls-series.mapper";

export function createBlsClient(
  baseUrl: string,
  apiKey: string | undefined,
  http: ProviderHttpClient,
) {
  return {
    async getPointsAsync(seriesId: string, startYear: number, endYear: number): Promise<Point[]> {
      const url = URL.parse(`${baseUrl}/timeseries/data/${encodeURIComponent(seriesId)}`);

      if (!url) {
        throw new ErrorException(ProviderError.invalidRequest);
      }

      url.search = new URLSearchParams({
        startyear: String(startYear),
        endyear: String(endYear),
        ...(apiKey ? { registrationkey: apiKey } : {}),
      }).toString();

      const { status, Results } = blsSeriesResponseSchema.parse(await http.jsonAsync(url));
      const series = Results?.series.find((item) => item.seriesID === seriesId);

      if (status !== SUCCEEDED || !series) {
        throw new ErrorException(ProviderError.requestRefused).with({ seriesId });
      }

      return series.data.flatMap(toMonthlyPoints);
    },
  };
}
