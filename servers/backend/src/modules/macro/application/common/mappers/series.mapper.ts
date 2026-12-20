import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { SeriesError } from "../../../domain/series/errors/series.error";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { crossCountryFeatures } from "../../../domain/feature-observations/value-objects/cross-country";
import type { IndicatorCode } from "../../../domain/indicators/value-objects/indicator-code";
import type { ReleaseEvent } from "../../../domain/release-events/release-event.entity";
import type { Series } from "../../../domain/series/series.entity";
import { providerAttributions } from "../../../domain/shared/constants/attribution";
import { toPoint, type Point } from "../../../domain/shared/value-objects/point";
import type { CompareResponse } from "../dtos/response/compare.response";
import type { GetSeriesResponse } from "../dtos/response/get-series.response";
import type { OverviewIndicatorResponse } from "../dtos/response/overview-indicator.response";
import type { SeriesHistoryModel } from "../dtos/result/series-history.model";

export function toGetSeriesResponse(
  country: CountryIso3,
  indicator: IndicatorCode,
  feature: string | undefined,
  series: Series,
  observations: Point[],
): GetSeriesResponse {
  return {
    country,
    indicator,
    feature: feature ?? null,
    series: {
      id: series.id,
      provider: series.provider,
      providerSeriesId: series.providerSeriesId,
      frequency: series.frequency,
      unit: feature ? "derived; see feature definition" : series.unit,
      seasonalAdjustment: series.seasonalAdjustment,
      methodology: series.methodology,
    },
    observations,
    attributions: providerAttributions([series.provider], Boolean(feature)),
  };
}

export function toCompositeSeriesResponse(
  country: CountryIso3,
  indicator: IndicatorCode,
  used: readonly Series[],
  observations: Point[],
): GetSeriesResponse {
  return {
    country,
    indicator,
    feature: null,
    series: null,
    sources: used.map((series) => ({
      seriesId: series.id,
      provider: series.provider,
      providerSeriesId: series.providerSeriesId,
      unit: series.unit,
      methodology: series.methodology,
    })),
    observations,
    attributions: providerAttributions(
      used.map((series) => series.provider),
      true,
    ),
  };
}

export function toOverviewIndicatorResponse(
  { series, indicator, observations }: SeriesHistoryModel,
  releases: readonly ReleaseEvent[],
): OverviewIndicatorResponse {
  const [latest, previous] = observations.toReversed();

  if (!latest) {
    throw new ErrorException(SeriesError.notFound);
  }

  return {
    indicator: indicator.code,
    latest: toPoint(latest),
    previous: previous ? toPoint(previous) : null,
    change: previous ? latest.value - previous.value : null,
    nextRelease:
      releases.find(
        (release) =>
          release.provider === series.provider && release.releaseId === series.providerReleaseId,
      ) ?? null,
    provider: series.provider,
    frequency: series.frequency,
    unit: series.unit,
    methodology: series.methodology,
  };
}

export function toCompareResponse(
  indicator: IndicatorCode,
  countries: CountryIso3[],
  histories: readonly SeriesHistoryModel[],
): CompareResponse {
  const reference = histories[0]!.series;

  const columns = histories.map((history, index) => ({
    country: countries[index]!,
    history,
    values: new Map(history.observations.map((point) => [point.periodDate, point.value])),
  }));

  const shared = [...columns[0]!.values.keys()]
    .filter((date) => columns.every(({ values }) => values.has(date)))
    .sort();

  return {
    indicator,
    countries,
    crossSection:
      crossCountryFeatures(
        Object.fromEntries(columns.map(({ country, history }) => [country, history.observations])),
      ) ?? null,
    frequency: reference.frequency,
    unit: reference.unit,
    mixedProviders: new Set(histories.map(({ series }) => series.provider)).size > 1,
    sources: columns.map(({ country, history: { series } }) => ({
      country,
      provider: series.provider,
      seriesId: series.id,
      methodology: series.methodology,
    })),
    observations: shared.map((periodDate) => ({
      periodDate,
      values: Object.fromEntries(
        columns.map(({ country, values }) => [country, values.get(periodDate)!]),
      ),
    })),
    attributions: providerAttributions(
      histories.map(({ series }) => series.provider),
      true,
    ),
  };
}
