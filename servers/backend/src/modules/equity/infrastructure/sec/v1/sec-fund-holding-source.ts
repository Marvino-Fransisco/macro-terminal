import { createTimedCacheByKey } from "@/platform/caching/timed-cache-by-key";
import type {
  ProviderHttpClient,
  ProviderTextClient,
} from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { FundHoldingSource } from "../../../application/common/contracts/outbound/fund-holding-source";
import { COVER_FILE, INDEX_FILE, REPORT_LIFETIME_MS, RETRY_MS, XML_SUFFIX } from "../constants/sec";
import { SecError } from "../errors/sec.error";
import { secFilingIndexResponseSchema } from "./dtos/response/sec-filing-index.response";
import { secInformationTableResponseSchema } from "./dtos/response/sec-information-table.response";
import { toHoldings } from "./mappers/sec-information-table.mapper";
import { toArchivePath } from "./mappers/sec-url.mapper";
import { createSecXmlParser } from "./sec-xml";

export function createSecFundHoldingSource(
  archiveUrl: string,
  clock: Clock,
  http: ProviderHttpClient & ProviderTextClient,
): FundHoldingSource {
  const parser = createSecXmlParser();

  const cache = createTimedCacheByKey(
    async (path: string) => {
      const { directory } = secFilingIndexResponseSchema.parse(
        await http.jsonAsync(new URL(`${path}/${INDEX_FILE}`, archiveUrl)),
      );

      const table = directory.item.find(
        ({ name }) => name.toLowerCase().endsWith(XML_SUFFIX) && name !== COVER_FILE,
      );

      if (!table) {
        throw new ErrorException(SecError.noHoldingsTable);
      }

      return toHoldings(
        secInformationTableResponseSchema.parse(
          parser.parse(await http.textAsync(new URL(`${path}/${table.name}`, archiveUrl))),
        ),
      );
    },
    REPORT_LIFETIME_MS,
    RETRY_MS,
    clock,
  );

  return { listHoldingsAsync: (cik, { folder }) => cache.getAsync(toArchivePath(cik, folder)) };
}
