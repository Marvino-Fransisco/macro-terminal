import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import {
  createCountryIso3,
  type CountryIso3,
} from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import type { ReleaseEvent } from "../../../domain/release-events/release-event.entity";
import { providerAttributions } from "../../../domain/shared/constants/attribution";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import type { CalendarCriteria } from "../../common/dtos/query/calendar.criteria";
import type { GetCalendarRequest } from "../../common/dtos/request/get-calendar.request";
import type { CalendarResponse } from "../../common/dtos/response/calendar.response";

export function createGetCalendarHandler(
  countries: Query<CountryIso3, Country | undefined>,
  calendar: Query<CalendarCriteria, ReleaseEvent[]>,
) {
  return {
    async handleAsync(
      request: GetCalendarRequest,
      signal?: AbortSignal,
    ): Promise<CalendarResponse> {
      createPeriodRange(request.from, request.to);

      const country = request.country
        ? await countries.executeAsync(createCountryIso3(request.country), signal)
        : undefined;

      if (request.country && !country) {
        return { events: [], attributions: [] };
      }

      const events = await calendar.executeAsync(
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
