import { createTimedCache } from "@/platform/caching/timed-cache";
import type { ProviderHttpClient } from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { KNOWN_COMPANIES } from "../../../application/common/constants/companies";
import type { CompanyDirectory } from "../../../application/common/contracts/outbound/company-directory";
import { RETRY_MS, TICKERS_LIFETIME_MS, TICKERS_PATH } from "../constants/sec";
import { secTickersResponseSchema } from "./dtos/response/sec-tickers.response";

export function createSecCompanyDirectory(
  archiveUrl: string,
  clock: Clock,
  http: ProviderHttpClient | undefined,
): CompanyDirectory {
  const cache =
    http &&
    createTimedCache(
      async () => {
        const rows = secTickersResponseSchema.parse(
          await http.jsonAsync(new URL(TICKERS_PATH, archiveUrl)),
        );

        return new Map(
          Object.values(rows).map(({ ticker, cik_str }) => [ticker.toUpperCase(), cik_str]),
        );
      },
      TICKERS_LIFETIME_MS,
      RETRY_MS,
      clock,
    );

  return {
    async findCikAsync(ticker) {
      const known = KNOWN_COMPANIES[ticker];

      if (known !== undefined || !cache) {
        return known;
      }

      return (await cache.getAsync().catch(() => undefined))?.get(ticker);
    },
  };
}
