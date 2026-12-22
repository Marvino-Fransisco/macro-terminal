import { createTimedCache } from "@/platform/caching/timed-cache";
import {
  createProviderHttpClient,
  type ProviderTextClient,
} from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { PolicyMeetingSource } from "../../../application/common/contracts/outbound/policy-meeting-source";
import { ProviderError } from "../../../application/common/errors/provider.error";
import {
  CALENDAR_PATH,
  MEETINGS_LIFETIME_MS,
  MEETINGS_RETRY_MS,
} from "../constants/federal-reserve";
import { toMeetingDates } from "./mappers/meeting-calendar.mapper";

export function createFederalReservePolicyMeetingSource(
  baseUrl: string,
  clock: Clock,
  http: ProviderTextClient = createProviderHttpClient({ clock }),
): PolicyMeetingSource {
  const cache = createTimedCache(
    async () => {
      const meetings = toMeetingDates(await http.textAsync(new URL(CALENDAR_PATH, baseUrl)));

      if (meetings.length === 0) {
        throw new ErrorException(ProviderError.requestRefused);
      }

      return meetings;
    },
    MEETINGS_LIFETIME_MS,
    MEETINGS_RETRY_MS,
    clock,
  );

  return { listMeetingsAsync: () => cache.getAsync() };
}
