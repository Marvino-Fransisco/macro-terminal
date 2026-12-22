import { createPeriodDate } from "@/modules/macro/domain/shared/value-objects/period-date";

export const marketSources = {
  industryReturns: {
    listMonthsAsync: async () => [
      { month: "2026-08", market: 1, returns: { BusEq: 3, Utils: 0 } },
      { month: "2026-09", market: -2, returns: { BusEq: -4, Utils: 1 } },
    ],
  },
  policyMeetings: {
    listMeetingsAsync: async () => [createPeriodDate("2026-12-09"), createPeriodDate("2027-01-27")],
  },
};
