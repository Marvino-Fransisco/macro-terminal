import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { ProviderHttpClient } from "@/platform/fetching/provider-http-client";
import { ProviderError } from "../../../application/common/errors/provider.error";

export function createFredClient(apiKey: string, baseUrl: string, http: ProviderHttpClient) {
  if (!apiKey.trim()) {
    throw new ErrorException(ProviderError.missingApiKey);
  }

  return {
    async getAsync(path: string, params: Readonly<Record<string, string>>): Promise<unknown> {
      const url = URL.parse(`${baseUrl}/${path}`);

      if (!url) {
        throw new ErrorException(ProviderError.invalidRequest);
      }

      url.search = new URLSearchParams({
        ...params,
        api_key: apiKey,
        file_type: "json",
      }).toString();

      return http.jsonAsync(url);
    },

    async listAsync<T>(
      path: string,
      params: Readonly<Record<string, string>>,
      pageSize: number,
      toPage: (body: unknown) => { readonly count: number; readonly rows: readonly T[] },
    ): Promise<T[]> {
      const all: T[] = [];
      let count = Infinity;

      while (all.length < count) {
        const page = toPage(
          await this.getAsync(path, {
            ...params,
            limit: String(pageSize),
            offset: String(all.length),
          }),
        );

        count = page.count;

        if (page.rows.length === 0 && all.length < count) {
          throw new ErrorException(ProviderError.incompletePagination);
        }

        all.push(...page.rows);
      }

      return all;
    },
  };
}
