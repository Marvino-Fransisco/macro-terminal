import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { CURRENCIES_BY_ISO3 } from "../../../domain/countries/constants/economies";
import { RATE_LOOKBACK_DAYS } from "../../../domain/countries/constants/economy-metrics";
import type { Country } from "../../../domain/countries/country.entity";
import { findEconomy } from "../../../domain/countries/value-objects/economy";
import { scoreEconomy } from "../../../domain/countries/value-objects/strength";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { RATE_CODE, READING_CODES } from "../../common/constants/economy-codes";
import type { PanelPointsCriteria } from "../../common/dtos/query/panel-points.criteria";
import type { CurrencyBoardResponse } from "../../common/dtos/response/currency-board.response";
import type { PanelPointModel } from "../../common/dtos/result/panel-point.model";
import { toCurrencyResponse, toEconomyReadings } from "../../common/mappers/currency.mapper";

export function createGetCurrencyBoardHandler(
  countries: Query<void, Country[]>,
  panelPoints: Query<PanelPointsCriteria, PanelPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<CurrencyBoardResponse> {
      const today = toPeriodDate(clock.now());

      const [known, latest, earlier] = await Promise.all([
        countries.executeAsync(undefined, signal),
        panelPoints.executeAsync({ codes: READING_CODES, asOf: today }, signal),
        panelPoints.executeAsync(
          { codes: [RATE_CODE], asOf: daysBefore(today, RATE_LOOKBACK_DAYS) },
          signal,
        ),
      ]);

      const rows = known
        .filter(({ iso3 }) => CURRENCIES_BY_ISO3.has(iso3))
        .map((country) => {
          const economy = findEconomy(country.iso3);

          return {
            country,
            economy,
            readings: toEconomyReadings(economy, latest, earlier, today),
          };
        });

      const universe = rows.map(({ readings }) => readings);

      return {
        currencies: rows.map(({ country, economy, readings }) =>
          toCurrencyResponse({ country, economy, strength: scoreEconomy(readings, universe) }),
        ),
      };
    },
  };
}
