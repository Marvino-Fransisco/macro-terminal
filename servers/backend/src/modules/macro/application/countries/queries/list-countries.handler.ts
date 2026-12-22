import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Country } from "../../../domain/countries/country.entity";
import type { SeriesCoverageCriteria } from "../../common/dtos/query/series-coverage.criteria";
import type { CountryCoverageResponse } from "../../common/dtos/response/country-coverage.response";
import type { CoverageRowModel } from "../../common/dtos/result/coverage-row.model";
import { toCountryCoverageResponse } from "../../common/mappers/country.mapper";

export function createListCountriesHandler(
  countries: Query<void, Country[]>,
  seriesCoverage: Query<SeriesCoverageCriteria, CoverageRowModel[]>,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<CountryCoverageResponse[]> {
      const [rows, covered] = await Promise.all([
        countries.executeAsync(undefined, signal),
        seriesCoverage.executeAsync({ publicOnly: true }, signal),
      ]);

      return rows.map((country) => toCountryCoverageResponse(country, covered));
    },
  };
}
