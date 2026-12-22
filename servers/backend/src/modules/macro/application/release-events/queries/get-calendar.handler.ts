import type { FindCountryCriteria } from "../../common/dtos/query/find-country.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import type { ReleaseEvent } from "../../../domain/release-events/release-event.entity";
import { providerAttributions } from "../../../domain/shared/constants/attribution";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import type { ReleaseCalendarCriteria } from "../../common/dtos/query/release-calendar.criteria";
import type { GetCalendarRequest } from "../../common/dtos/request/get-calendar.request";
import type { CalendarResponse } from "../../common/dtos/response/calendar.response";

export function createGetCalendarHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  releaseCalendar: Query<ReleaseCalendarCriteria, ReleaseEvent[]>,
) {
  return {
    async handleAsync(
      request: GetCalendarRequest,
      signal?: AbortSignal,
    ): Promise<CalendarResponse> {
      createPeriodRange(request.from, request.to);

      const country = request.country
        ? await findCountry.executeAsync({ iso3: createCountryIso3(request.country) }, signal)
        : undefined;

      if (request.country && !country) {
        return { events: [], attributions: [] };
      }

      const events = await releaseCalendar.executeAsync(
        {
          from: createPeriodDate(request.from),
          to: createPeriodDate(request.to),
          ...(country ? { countryId: country.id } : {}),
        },
        signal,
      );

      return { events, attributions: providerAttributions(events.map((event) => event.provider)) };
    },
  };
}
