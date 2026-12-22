import { createTimedCacheByKey } from "@/platform/caching/timed-cache-by-key";
import type { ProviderTextClient } from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { InsiderReportSource } from "../../../application/common/contracts/outbound/insider-report-source";
import { REPORT_LIFETIME_MS, RETRY_MS } from "../constants/sec";
import { secOwnershipResponseSchema } from "./dtos/response/sec-ownership.response";
import { toInsiderTrades } from "./mappers/sec-ownership.mapper";
import { toArchivePath } from "./mappers/sec-url.mapper";
import { createSecXmlParser } from "./sec-xml";

export function createSecInsiderReportSource(
  archiveUrl: string,
  clock: Clock,
  http: ProviderTextClient,
): InsiderReportSource {
  const parser = createSecXmlParser();

  const cache = createTimedCacheByKey(
    async (path: string) =>
      secOwnershipResponseSchema.parse(
        parser.parse(await http.textAsync(new URL(path, archiveUrl))),
      ),
    REPORT_LIFETIME_MS,
    RETRY_MS,
    clock,
  );

  return {
    async listTradesAsync(cik, { folder, document, filedOn }) {
      const name = document.split("/").at(-1) ?? "";

      return toInsiderTrades(
        await cache.getAsync(`${toArchivePath(cik, folder)}/${name}`),
        filedOn,
      );
    },
  };
}
