import { createTimedCacheByKey } from "@/platform/caching/timed-cache-by-key";
import type { ProviderHttpClient } from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { CompanyFilingSource } from "../../../application/common/contracts/outbound/company-filing-source";
import { FILINGS_LIFETIME_MS, RETRY_MS, SUBMISSIONS_PATH } from "../constants/sec";
import { secSubmissionsResponseSchema } from "./dtos/response/sec-submissions.response";
import { toCompanyFilingsModel } from "./mappers/sec-submissions.mapper";
import { toCikFile } from "./mappers/sec-url.mapper";

export function createSecCompanyFilingSource(
  dataUrl: string,
  clock: Clock,
  http: ProviderHttpClient,
): CompanyFilingSource {
  const cache = createTimedCacheByKey(
    async (cik: number) =>
      toCompanyFilingsModel(
        cik,
        secSubmissionsResponseSchema.parse(
          await http.jsonAsync(new URL(`${SUBMISSIONS_PATH}/${toCikFile(cik)}`, dataUrl)),
        ),
      ),
    FILINGS_LIFETIME_MS,
    RETRY_MS,
    clock,
  );

  return { getFilingsAsync: (cik) => cache.getAsync(cik) };
}
