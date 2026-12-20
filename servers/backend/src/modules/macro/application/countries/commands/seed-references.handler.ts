import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { UnitOfWork } from "@/shared-kernel/application/contracts/outbound/unit-of-work";
import type { CountryRepository } from "../../../domain/countries/country-repository";
import { createCountry } from "../../../domain/countries/country.entity";
import { INDICATORS } from "../../../domain/indicators/constants/indicators";
import type { IndicatorRepository } from "../../../domain/indicators/indicator-repository";
import { createIndicator } from "../../../domain/indicators/indicator.entity";
import type { CountrySource } from "../../common/contracts/outbound/country-source";
import type { SeedReferencesResponse } from "../../common/dtos/response/seed-references.response";

export function createSeedReferencesHandler(
  source: CountrySource,
  countries: CountryRepository,
  indicators: IndicatorRepository,
  unitOfWork: UnitOfWork,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<SeedReferencesResponse> {
      const found = await source.fetchCountriesAsync(signal);
      const now = clock.now();

      await unitOfWork.runAsync(async () => {
        await countries.saveAsync(
          found.map((country) => createCountry(crypto.randomUUID(), country, now)),
          signal,
        );

        await indicators.addAsync(
          INDICATORS.map((indicator) => createIndicator(crypto.randomUUID(), indicator, now)),
          signal,
        );
      }, signal);

      return { countries: found.length, indicators: INDICATORS.length };
    },
  };
}
