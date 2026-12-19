import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Series } from "../../../../domain/series/series.entity";

export type CompareSourceResponse = Pick<Series, "provider" | "methodology"> & {
  country: CountryIso3;
  seriesId: string;
};
