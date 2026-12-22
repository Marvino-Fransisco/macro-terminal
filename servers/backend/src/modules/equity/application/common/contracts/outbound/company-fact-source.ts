import type { Fact } from "../../../../domain/shared/value-objects/fact";

export interface CompanyFactSource {
  listFactsAsync(cik: number, signal?: AbortSignal): Promise<readonly Fact[]>;
}
