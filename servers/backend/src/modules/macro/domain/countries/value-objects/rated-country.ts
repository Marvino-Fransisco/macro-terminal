import type { Country } from "../country.entity";
import type { Economy } from "./economy";
import type { Strength } from "./strength";

export type RatedCountry = {
  readonly country: Country;
  readonly economy: Economy;
  readonly strength: Strength;
};
