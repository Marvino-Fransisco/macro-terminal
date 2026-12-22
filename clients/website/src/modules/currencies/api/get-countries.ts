import { apiRequest } from "@/modules/backend";
import type { Country } from "./types";

const EURO_AREA = "EMU";

export const getCountries = async () =>
  (await apiRequest<Country[]>("/macro/countries")).filter(
    ({ iso3, isAggregate }) => !isAggregate || iso3 === EURO_AREA,
  );
