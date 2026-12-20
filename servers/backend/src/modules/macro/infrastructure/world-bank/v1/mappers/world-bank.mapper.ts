import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCountryIso2 } from "@/shared-kernel/domain/value-objects/country-iso2";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { createName } from "@/shared-kernel/domain/value-objects/name";
import { parseProviderNumber } from "@/platform/fetching/provider-http-client";
import { ProviderError } from "../../../../application/common/errors/provider.error";
import type { ProviderCountryModel } from "../../../../application/common/dtos/params/provider-country.model";
import { createPoint, type Point } from "../../../../domain/shared/value-objects/point";
import { worldBankCountryResponseSchema } from "../dtos/response/world-bank-country.response";
import type { WorldBankObservationResponse } from "../dtos/response/world-bank-observation.response";

export function toProviderCountry(row: unknown): ProviderCountryModel {
  const country = worldBankCountryResponseSchema.parse(row);

  return {
    iso3: createCountryIso3(country.id),
    iso2: createCountryIso2(country.iso2Code),
    name: createName(country.name),
    currency: null,
    region: country.region.value,
    isAggregate: country.region.id === "NA",
  };
}

export function toAnnualPoints(row: WorldBankObservationResponse): Point[] {
  if (!/^\d{4}$/.test(row.date)) {
    throw new ErrorException(ProviderError.invalidPeriod).with({ period: row.date });
  }

  const value = parseProviderNumber(row.value);

  return value === undefined ? [] : [createPoint(`${row.date}-01-01`, value)];
}
