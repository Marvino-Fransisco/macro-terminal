import { strFromU8, unzipSync } from "fflate";
import { createTimedCache } from "@/platform/caching/timed-cache";
import {
  createProviderHttpClient,
  type ProviderBytesClient,
} from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { IndustryReturnsSource } from "../../../application/common/contracts/outbound/industry-returns-source";
import { ProviderError } from "../../../application/common/errors/provider.error";
import {
  FACTORS_FILE,
  INDUSTRIES_FILE,
  RETURNS_LIFETIME_MS,
  RETURNS_RETRY_MS,
} from "../constants/ken-french";
import { toSectorMonths } from "./mappers/monthly-returns.mapper";

export function createKenFrenchIndustryReturnsSource(
  baseUrl: string,
  clock: Clock,
  http: ProviderBytesClient = createProviderHttpClient({ clock }),
): IndustryReturnsSource {
  const cache = createTimedCache(
    async () => {
      const files = await Promise.all(
        [INDUSTRIES_FILE, FACTORS_FILE].map(async (name) => {
          const archive = unzipSync(await http.bytesAsync(new URL(`${baseUrl}/${name}`)));

          return Object.values(archive).map((file) => strFromU8(file, true));
        }),
      );

      const [industries, factors] = files.map(([content = ""]) => content);
      const months = toSectorMonths(industries ?? "", factors ?? "");

      if (months.length === 0) {
        throw new ErrorException(ProviderError.requestRefused);
      }

      return months;
    },
    RETURNS_LIFETIME_MS,
    RETURNS_RETRY_MS,
    clock,
  );

  return { listMonthsAsync: () => cache.getAsync() };
}
