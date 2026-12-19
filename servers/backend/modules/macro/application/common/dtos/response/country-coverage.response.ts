import type { Country } from "../../../../domain/countries/country.entity";

export type CountryCoverageResponse = Country & {
  coverageTier: number;
  indicatorCount: number;
};
