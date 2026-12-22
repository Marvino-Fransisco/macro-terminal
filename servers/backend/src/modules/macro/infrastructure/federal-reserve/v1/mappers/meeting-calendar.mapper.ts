import {
  createPeriodDate,
  type PeriodDate,
} from "../../../../domain/shared/value-objects/period-date";
import { DATE_PART_LENGTH, MONTH_NAME_LENGTH, MONTH_NAMES } from "../../constants/federal-reserve";

const toMeetingDate = (year: string, months: string, days: string): PeriodDate[] => {
  const name = (months.split("/").at(-1) ?? "").trim().slice(0, MONTH_NAME_LENGTH).toLowerCase();
  const month = MONTH_NAMES.findIndex((item) => item === name) + 1;
  const day = /^\d{1,2}(?:-(\d{1,2}))?\*?$/.exec(days.trim());

  return month === 0 || !day
    ? []
    : [
        createPeriodDate(
          [
            year,
            String(month).padStart(DATE_PART_LENGTH, "0"),
            (day[1] ?? days.replace("*", "")).trim().padStart(DATE_PART_LENGTH, "0"),
          ].join("-"),
        ),
      ];
};

export function toMeetingDates(html: string): PeriodDate[] {
  return html
    .split(/(?=\d{4} FOMC Meetings)/)
    .flatMap((section) => {
      const [, year] = /^(\d{4}) FOMC Meetings/.exec(section) ?? [];

      if (!year) {
        return [];
      }

      const rows = section.matchAll(
        /fomc-meeting__month[^>]*>(?:<strong>)?([^<]+)<[\s\S]*?fomc-meeting__date[^>]*>([^<]+)</g,
      );

      return [...rows].flatMap(([, months = "", days = ""]) => toMeetingDate(year, months, days));
    })
    .sort();
}
