import type { Country } from "./country.entity";

export interface CountryRepository {
  saveAsync(countries: readonly Country[], signal?: AbortSignal): Promise<void>;
}
