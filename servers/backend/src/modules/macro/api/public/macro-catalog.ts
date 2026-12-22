import type { SeedReferencesResponse } from "../../application/common/dtos/response/seed-references.response";

export interface MacroCatalog {
  seedReferencesAsync(signal?: AbortSignal): Promise<SeedReferencesResponse>;
  seedUsSeriesAsync(signal?: AbortSignal): Promise<number>;
  seedBlsSeriesAsync(signal?: AbortSignal): Promise<number>;
  seedGlobalSeriesAsync(signal?: AbortSignal): Promise<number>;
  seedOecdSeriesAsync(signal?: AbortSignal): Promise<number>;
  seedTreasurySeriesAsync(signal?: AbortSignal): Promise<number>;
  seedWorldBankSeriesAsync(signal?: AbortSignal): Promise<number>;
}
