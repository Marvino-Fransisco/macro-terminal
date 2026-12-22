import { createTimedCacheByKey } from "@/platform/caching/timed-cache-by-key";
import type { ProviderHttpClient } from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { PriceSource } from "../../../application/common/contracts/outbound/price-source";
import { DAY_LENGTH } from "../../../domain/shared/constants/periods";
import { addDays } from "../../../domain/shared/value-objects/day";
import {
  HISTORY_DAYS,
  PRICES_FILE,
  PRICES_LIFETIME_MS,
  PRICES_PATH,
  RETRY_MS,
  START_PARAMETER,
} from "../constants/tiingo";
import { tiingoPricesResponseSchema } from "./dtos/response/tiingo-prices.response";
import { toPriceBars } from "./mappers/tiingo-prices.mapper";

export function createTiingoPriceSource(
  url: string,
  clock: Clock,
  http: ProviderHttpClient,
): PriceSource {
  const cache = createTimedCacheByKey(
    async (ticker: string) => {
      const address = new URL(`${PRICES_PATH}/${ticker.toLowerCase()}/${PRICES_FILE}`, url);
      const today = clock.now().toISOString().slice(0, DAY_LENGTH);

      address.searchParams.set(START_PARAMETER, addDays(today, -HISTORY_DAYS));

      return toPriceBars(tiingoPricesResponseSchema.parse(await http.jsonAsync(address)));
    },
    PRICES_LIFETIME_MS,
    RETRY_MS,
    clock,
  );

  return { listBarsAsync: (ticker) => cache.getAsync(ticker) };
}
