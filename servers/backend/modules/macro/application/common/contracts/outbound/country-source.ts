import type { ProviderCountryModel } from "../../dtos/params/provider-country.model";

export interface CountrySource {
  fetchCountriesAsync(signal?: AbortSignal): Promise<ProviderCountryModel[]>;
}
