import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { CURRENCIES_BY_ISO3 } from "../../../domain/countries/constants/economies";
import { RATE_LOOKBACK_DAYS } from "../../../domain/countries/constants/economy-metrics";
import type { Country } from "../../../domain/countries/country.entity";
import { findEconomy } from "../../../domain/countries/value-objects/economy";
import { scoreEconomy } from "../../../domain/countries/value-objects/strength";
import { ScenarioError } from "../../../domain/shared/errors/scenario.error";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { RATE_CODE, READING_CODES } from "../../common/constants/economy-codes";
import type { PanelPointsCriteria } from "../../common/dtos/query/panel-points.criteria";
import type { GetCurrencyPairRequest } from "../../common/dtos/request/get-currency-pair.request";
import type { CurrencyPairResponse } from "../../common/dtos/response/currency-pair.response";
import type { PanelPointModel } from "../../common/dtos/result/panel-point.model";
import { toCurrencyPairResponse, toEconomyReadings } from "../../common/mappers/currency.mapper";

export function createGetCurrencyPairHandler(
  countries: Query<void, Country[]>,
  panelPoints: Query<PanelPointsCriteria, PanelPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(
      request: GetCurrencyPairRequest,
      signal?: AbortSignal,
    ): Promise<CurrencyPairResponse> {
      const today = toPeriodDate(clock.now());
      const codes = [createCountryIso3(request.base), createCountryIso3(request.quote)];

      const [known, latest, earlier] = await Promise.all([
        countries.executeAsync(undefined, signal),
        panelPoints.executeAsync({ codes: READING_CODES, asOf: today }, signal),
        panelPoints.executeAsync(
          { codes: [RATE_CODE], asOf: daysBefore(today, RATE_LOOKBACK_DAYS) },
          signal,
        ),
      ]);

      const universe = [...CURRENCIES_BY_ISO3.keys()].map((iso3) =>
        toEconomyReadings(findEconomy(iso3), latest, earlier, today),
      );

      const [base, quote] = codes.map((iso3) => {
        const country = known.find((item) => item.iso3 === iso3);

        if (!country) {
          throw new ErrorException(ScenarioError.countryNotFound).with({ country: iso3 });
        }

        const economy = findEconomy(iso3);
        const readings = toEconomyReadings(economy, latest, earlier, today);

        return { country, economy, strength: scoreEconomy(readings, universe) };
      });

      return toCurrencyPairResponse(base!, quote!);
    },
  };
}
