import { expect, test } from "bun:test";
import { strToU8, zipSync } from "fflate";
import { createFederalReservePolicyMeetingSource } from "@/modules/macro/infrastructure/federal-reserve/v1/federal-reserve-policy-meeting-source";
import { createFredReleaseHistorySource } from "@/modules/macro/infrastructure/fred/v1/fred-release-history-source";
import { createKenFrenchIndustryReturnsSource } from "@/modules/macro/infrastructure/ken-french/v1/ken-french-industry-returns-source";
import { createSystemClock } from "@/platform/time/system-clock";

const clock = createSystemClock();

const INDUSTRIES = [
  "This file was created using a database.",
  "",
  "  Average Value Weighted Returns -- Monthly",
  ",NoDur,Durbl",
  "192607,   1.45,  15.55",
  "192608,   3.97, -99.99",
  "",
  "  Average Equal Weighted Returns -- Monthly",
  ",NoDur,Durbl",
  "192607,   9.99,   9.99",
].join("\r\n");

const FACTORS = [
  "This file was created using a database.",
  "",
  ",Mkt-RF,SMB,HML,RF",
  "192607,    2.96,   -2.56,   -2.43,    0.22",
  "192608,    2.64,   -1.17,    3.82,    0.25",
  "",
  " Annual Factors: January-December ",
  ",Mkt-RF,SMB,HML,RF",
  "  1927,   29.47,   -2.46,   -3.75,    3.12",
].join("\r\n");

test("industry returns come from the first table and skip missing values", async () => {
  const source = createKenFrenchIndustryReturnsSource("https://data.test/ftp", clock, {
    bytesAsync: async (url) =>
      zipSync({ "file.csv": strToU8(url.pathname.includes("12_Industry") ? INDUSTRIES : FACTORS) }),
  });

  expect(await source.listMonthsAsync()).toEqual([
    { month: "1926-07", market: expect.closeTo(3.18), returns: { NoDur: 1.45, Durbl: 15.55 } },
    { month: "1926-08", market: expect.closeTo(2.89), returns: { NoDur: 3.97 } },
  ]);
});

const meeting = (month: string, days: string) =>
  `<div class="fomc-meeting__month col-xs-5"><strong>${month}</strong></div>
   <div class="fomc-meeting__date col-xs-4">${days}</div>`;

test("meetings end on their last day and votes by note are skipped", async () => {
  const html = [
    "<h4>2025 FOMC Meetings</h4>",
    meeting("August", "22 (notation vote)"),
    meeting("December", "9-10*"),
    "<h4>2024 FOMC Meetings</h4>",
    meeting("Apr/May", "30-1"),
    meeting("Jan/Feb", "31-1"),
  ].join("");

  const source = createFederalReservePolicyMeetingSource("https://fed.test", clock, {
    textAsync: async () => html,
  });

  expect(await source.listMeetingsAsync()).toEqual(
    ["2024-02-01", "2024-05-01", "2025-12-10"].map((value) => expect.stringMatching(value)),
  );
});

test("an unreadable Fed calendar is an error, not an empty list", async () => {
  const source = createFederalReservePolicyMeetingSource("https://fed.test", clock, {
    textAsync: async () => "<html></html>",
  });

  await expect(source.listMeetingsAsync()).rejects.toThrow("Macro.Provider.RequestRefused");
});

test("FRED release history asks for first releases and the full schedule", async () => {
  const urls: URL[] = [];

  const source = createFredReleaseHistorySource("key", "https://fred.test", clock, {
    jsonAsync: async (url) => {
      urls.push(url);

      return url.pathname.endsWith("release/dates")
        ? { count: 1, release_dates: [{ release_id: 10, date: "2027-01-13" }] }
        : {
            count: 1,
            observations: [{ date: "2026-11-01", realtime_start: "2026-12-10", value: "1" }],
          };
    },
  });

  expect(await source.listFirstReleasesAsync("CPIAUCSL")).toEqual([
    {
      periodDate: expect.stringMatching("2026-11-01"),
      releasedOn: expect.stringMatching("2026-12-10"),
    },
  ]);

  expect(await source.listReleaseDatesAsync("10")).toEqual([expect.stringMatching("2027-01-13")]);
  expect(urls[0]?.searchParams.get("output_type")).toBe("4");
  expect(urls[1]?.searchParams.get("include_release_dates_with_no_data")).toBe("true");
});
