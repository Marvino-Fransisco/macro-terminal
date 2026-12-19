import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { ProviderError } from "../../application/common/errors/provider.error";
import type { MacroDataProvider } from "../../application/common/contracts/outbound/macro-data-provider";
import type { CountryInput } from "../../domain/countries/country.entity";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { createCountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import { createName } from "@/shared-kernel/domain/value-objects/name";
import {
  createPoint,
  type Point,
} from "../../domain/shared/value-objects/point";
import {
  createProviderHttpClient,
  parseProviderNumber,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import { worldBankCountryResponseSchema } from "./v1/dtos/response/world-bank-country.response";
import { worldBankEnvelopeResponseSchema } from "./v1/dtos/response/world-bank-envelope.response";
import { worldBankIndicatorResponseSchema } from "./v1/dtos/response/world-bank-indicator.response";
import { worldBankObservationResponseSchema, type WorldBankObservationResponse } from "./v1/dtos/response/world-bank-observation.response";

export function createWorldBankProvider(
  baseUrl: string,
  http: ProviderHttpClient = createProviderHttpClient(),
): MacroDataProvider & { fetchCountriesAsync(): Promise<CountryInput[]> } {
  async function pagesAsync(
    path: string,
    params: Record<string, string> = {},
  ): Promise<unknown[]> {
    const results: unknown[] = [];
    let page = 1;
    let totalPages = 1;

    while (page <= totalPages) {
      let url: URL;

      try {
        url = new URL(`${baseUrl}/${path}`);
      } catch {
        throw new ErrorException(ProviderError.invalidRequest);
      }

      url.search = new URLSearchParams({
        format: "json",
        per_page: "20000",
        ...params,
        page: String(page),
      }).toString();

      const [meta, rows] = worldBankEnvelopeResponseSchema.parse(await http.jsonAsync(url));
      totalPages = meta.pages;
      results.push(...(rows ?? []));
      page++;
    }

    return results;
  }

  const cache = new Map<
    string,
    { expires: number; data: Promise<WorldBankObservationResponse[]> }
  >();

  return {
    async fetchCountriesAsync() {
      return (await pagesAsync("country")).map((row) => {
        const country = worldBankCountryResponseSchema.parse(row);

        return {
          iso3: createCountryIso3(country.id),
          iso2: createCountryIso2(country.iso2Code),
          name: createName(country.name),
          currency: null,
          region: country.region.value,
          isAggregate: country.region.id === "NA",
        };
      });
    },

    async fetchSeriesMetadataAsync(id) {
      const code = id.includes(":") ? id.split(":")[1]! : id;
      const [raw] = await pagesAsync(`indicator/${encodeURIComponent(code)}`);

      const metadata = worldBankIndicatorResponseSchema.parse(raw);
      if (metadata.id !== code)
        {throw new ErrorException(ProviderError.missingMetadata).with({ code });}

      return {
        id,
        title: metadata.name,
        unit: metadata.unit || "provider-defined",
        frequency: "annual",
        seasonalAdjustment: "nsa",
        notes: metadata.sourceNote ?? "",
        lastUpdated: null,
        releaseId: null,
      };
    },

    async fetchObservationsAsync(request): Promise<Point[]> {
      const [country, indicator, extra] = request.providerSeriesId.split(":");
      if (!country || !indicator || extra || !/^[A-Z]{3}$/.test(country))
        {throw new ErrorException(ProviderError.invalidSeriesId).with({ seriesId: request.providerSeriesId });}

      const range = `${request.from?.slice(0, 4) ?? "1960"}:${request.to?.slice(0, 4) ?? new Date().getUTCFullYear()}`;
      const key = `${indicator}:${range}`;

      let cached = cache.get(key);
      if (!cached || cached.expires <= Date.now()) {
        const data = pagesAsync(
          `country/all/indicator/${encodeURIComponent(indicator)}`,
          { date: range },
        ).then((rows) => rows.map((row) => worldBankObservationResponseSchema.parse(row)));
        cached = { expires: Date.now() + 3600_000, data };
        cache.set(key, cached);
        void data.catch(() => cache.delete(key));
      }

      const rows = await cached.data;
      const result: Point[] = [];

      for (const row of rows) {
        if (row.countryiso3code !== country) {continue;}
        if (!/^\d{4}$/.test(row.date))
          {throw new ErrorException(ProviderError.invalidPeriod).with({ period: row.date });}

        const value = parseProviderNumber(row.value);
        const periodDate = `${row.date}-01-01`;
        if (
          value !== undefined &&
          (!request.from || periodDate >= request.from) &&
          (!request.to || periodDate <= request.to)
        )
          {result.push(createPoint(periodDate, value));}
      }

      return result.sort((a, b) => a.periodDate.localeCompare(b.periodDate));
    },
  };
}
