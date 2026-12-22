import type { FindCountryCriteria } from "../../common/dtos/query/find-country.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import { RELEASE_HORIZON_DAYS } from "../../../domain/release-events/constants/horizon";
import type { ReleaseEvent } from "../../../domain/release-events/release-event.entity";
import type { Series } from "../../../domain/series/series.entity";
import { providerAttributions } from "../../../domain/shared/constants/attribution";
import { DAY_MS } from "../../../domain/shared/constants/time";
import { toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import type { ReleaseCalendarCriteria } from "../../common/dtos/query/release-calendar.criteria";
import type { CountrySeriesCriteria } from "../../common/dtos/query/country-series.criteria";
import type { SeriesHistoryCriteria } from "../../common/dtos/query/series-history.criteria";
import type { OverviewIndicatorResponse } from "../../common/dtos/response/overview-indicator.response";
import type { OverviewResponse } from "../../common/dtos/response/overview.response";
import type { SeriesHistoryModel } from "../../common/dtos/result/series-history.model";
import { toOverviewIndicatorResponse } from "../../common/mappers/series.mapper";

export function createGetOverviewHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  countrySeries: Query<CountrySeriesCriteria, Series[]>,
  seriesHistory: Query<SeriesHistoryCriteria, SeriesHistoryModel | undefined>,
  releaseCalendar: Query<ReleaseCalendarCriteria, ReleaseEvent[]>,
  clock: Clock,
) {
  return {
    async handleAsync(countryCode: string, signal?: AbortSignal): Promise<OverviewResponse> {
      const iso3 = createCountryIso3(countryCode);
      const country = await findCountry.executeAsync({ iso3 }, signal);

      if (!country) {
        return { country: iso3, indicators: [], attributions: [] };
      }

      const now = clock.now();

      const visible = await countrySeries.executeAsync(
        { countryId: country.id, publicOnly: true },
        signal,
      );

      const releases = await releaseCalendar.executeAsync(
        {
          from: toPeriodDate(now),
          to: toPeriodDate(new Date(now.getTime() + RELEASE_HORIZON_DAYS * DAY_MS)),
          countryId: country.id,
        },
        signal,
      );

      const rows: OverviewIndicatorResponse[] = [];

      for (const indicatorId of new Set(visible.map((series) => series.indicatorId))) {
        const history = await seriesHistory.executeAsync(
          { countryId: country.id, indicatorId, publicOnly: true },
          signal,
        );

        if (history) {
          rows.push(toOverviewIndicatorResponse(history, releases));
        }
      }

      return {
        country: iso3,
        indicators: rows,
        attributions: providerAttributions(
          rows.map((row) => row.provider),
          true,
        ),
      };
    },
  };
}
