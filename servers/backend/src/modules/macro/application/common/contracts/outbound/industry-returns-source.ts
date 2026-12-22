import type { SectorMonth } from "../../../../domain/feature-observations/value-objects/sector-study";

export interface IndustryReturnsSource {
  listMonthsAsync(signal?: AbortSignal): Promise<readonly SectorMonth[]>;
}
