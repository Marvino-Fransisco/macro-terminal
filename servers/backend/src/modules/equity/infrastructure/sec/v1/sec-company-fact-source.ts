import { createTimedCacheByKey } from "@/platform/caching/timed-cache-by-key";
import type { ProviderHttpClient } from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { CompanyFactSource } from "../../../application/common/contracts/outbound/company-fact-source";
import { STATEMENT_TAGS } from "../../../application/common/constants/statement-lines";
import { FACTS_LIFETIME_MS, FACTS_PATH, RETRY_MS, TAXONOMY } from "../constants/sec";
import { secCompanyFactsResponseSchema } from "./dtos/response/sec-company-facts.response";
import { toFacts } from "./mappers/sec-facts.mapper";
import { toCikFile } from "./mappers/sec-url.mapper";

export function createSecCompanyFactSource(
  dataUrl: string,
  clock: Clock,
  http: ProviderHttpClient,
): CompanyFactSource {
  const cache = createTimedCacheByKey(
    async (cik: number) => {
      const { facts } = secCompanyFactsResponseSchema.parse(
        await http.jsonAsync(new URL(`${FACTS_PATH}/${toCikFile(cik)}`, dataUrl)),
      );

      return toFacts(facts[TAXONOMY] ?? {}, STATEMENT_TAGS);
    },
    FACTS_LIFETIME_MS,
    RETRY_MS,
    clock,
  );

  return { listFactsAsync: (cik) => cache.getAsync(cik) };
}
