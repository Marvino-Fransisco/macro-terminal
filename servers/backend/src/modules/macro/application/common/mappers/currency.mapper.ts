import type { Economy } from "../../../domain/countries/value-objects/economy";
import type { RatedCountry } from "../../../domain/countries/value-objects/rated-country";
import type { EconomyReadings } from "../../../domain/countries/value-objects/economy-metric";
import { metricEdge, pairVerdict } from "../../../domain/countries/value-objects/pair-verdict";
import type { Strength } from "../../../domain/countries/value-objects/strength";
import { daysBefore, type PeriodDate } from "../../../domain/shared/value-objects/period-date";
import { toPoint, type Point } from "../../../domain/shared/value-objects/point";
import { RATE_CODE, READING_SOURCES } from "../constants/economy-codes";
import type { CurrencyPairResponse } from "../dtos/response/currency-pair.response";
import type { CurrencyResponse } from "../dtos/response/currency.response";
import type { PairRowResponse } from "../dtos/response/pair-row.response";
import type { StrengthFactorResponse } from "../dtos/response/strength-factor.response";
import type { PanelPointModel } from "../dtos/result/panel-point.model";

const toFoundPoint = (
  points: readonly PanelPointModel[],
  iso3: string,
  code: string,
): Point | undefined => {
  const found = points.find((point) => point.countryIso3 === iso3 && point.code === code);

  return found && toPoint(found);
};

export function toEconomyReadings(
  { iso3, rateIso3 }: Economy,
  latest: readonly PanelPointModel[],
  earlier: readonly PanelPointModel[],
  today: PeriodDate,
): EconomyReadings {
  const readings = READING_SOURCES.flatMap(({ key, code, maxAgeDays }) => {
    const point = toFoundPoint(latest, code === RATE_CODE ? rateIso3 : iso3, code);

    return point && point.periodDate >= daysBefore(today, maxAgeDays) ? [[key, point]] : [];
  });

  const earlierRate = toFoundPoint(earlier, rateIso3, RATE_CODE);

  return { ...Object.fromEntries(readings), ...(earlierRate ? { earlierRate } : {}) };
}

const toStrengthFactorResponse = ({
  metric: { key, name, unit, decimals, weight, reason },
  point,
  percentile,
}: Strength["factors"][number]): StrengthFactorResponse => ({
  key,
  name,
  unit,
  decimals,
  weight,
  reason,
  latest: point,
  percentile,
});

export const toCurrencyResponse = ({
  country,
  economy: { currency, isMajor, peg },
  strength,
}: RatedCountry): CurrencyResponse => ({
  iso3: country.iso3,
  name: country.name,
  currency,
  isMajor,
  peg,
  score: strength.score,
  factors: strength.factors.map(toStrengthFactorResponse),
});

export function toCurrencyPairResponse(
  base: RatedCountry,
  quote: RatedCountry,
): CurrencyPairResponse {
  const rows = base.strength.factors.map(({ metric, point }, index): PairRowResponse => {
    const other = quote.strength.factors[index]?.point ?? null;

    return {
      key: metric.key,
      name: metric.name,
      unit: metric.unit,
      decimals: metric.decimals,
      weight: metric.weight,
      reason: metric.reason,
      base: point,
      quote: other,
      edge: metricEdge(metric, point?.value, other?.value),
    };
  });

  const [rate] = rows;

  return {
    base: toCurrencyResponse(base),
    quote: toCurrencyResponse(quote),
    verdict: pairVerdict(
      { economy: base.economy, score: base.strength.score },
      { economy: quote.economy, score: quote.strength.score },
    ),
    rateGap: rate?.base && rate.quote ? rate.base.value - rate.quote.value : null,
    rows,
  };
}
