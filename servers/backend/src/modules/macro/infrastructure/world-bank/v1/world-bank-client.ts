import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { ProviderHttpClient } from "@/platform/fetching/provider-http-client";
import { ProviderError } from "../../../application/common/errors/provider.error";
import { WORLD_BANK_PAGE_SIZE } from "../constants/world-bank";
import { worldBankEnvelopeResponseSchema } from "./dtos/response/world-bank-envelope.response";

export function createWorldBankClient(baseUrl: string, http: ProviderHttpClient) {
  return {
    async listAsync(
      path: string,
      params: Readonly<Record<string, string>> = {},
    ): Promise<unknown[]> {
      const url = URL.parse(`${baseUrl}/${path}`);

      if (!url) {
        throw new ErrorException(ProviderError.invalidRequest);
      }

      const results: unknown[] = [];
      let totalPages = 1;

      for (let page = 1; page <= totalPages; page++) {
        const pageUrl = new URL(url);

        pageUrl.search = new URLSearchParams({
          format: "json",
          per_page: WORLD_BANK_PAGE_SIZE,
          ...params,
          page: String(page),
        }).toString();

        const [meta, rows] = worldBankEnvelopeResponseSchema.parse(await http.jsonAsync(pageUrl));

        totalPages = meta.pages;
        results.push(...(rows ?? []));
      }

      return results;
    },
  };
}
