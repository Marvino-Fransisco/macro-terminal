import { DeskSnapshot } from "@/components/shared/desk-snapshot";
import { Badge } from "bokman-ui/badge";
import { Card } from "bokman-ui/card";
import Link from "next/link";
import { formatValue, getPolicyStance, getRecentChanges, IndicatorTable, type RecentChange } from "@/modules/macro";
import { byNextResults, companyPath, daysUntil, getEarnings } from "@/modules/stocks";
import { getGauges, getProfile, getReadings, readAlerts } from "@/modules/workspace";
import { GaugeTile } from "../components/gauge-tile";
import { CHECKLIST } from "../lib/checklist";

const DAYS = 7;
const RESULTS_WINDOW_DAYS = 30;
const GROUPS_SHOWN = 5;
const ROWS_SHOWN = 12;

function byDay(changes: RecentChange[]) {
  const days = [...new Set(changes.map(({ updatedOn }) => updatedOn))];

  return days.map((day) => ({
    name: day,
    indicators: changes.filter(({ updatedOn }) => updatedOn === day).map(({ indicator }) => indicator),
  }));
}

export async function TodayView() {
  const [profile, gauges, readings, changes, stance] = await Promise.all([
    getProfile(),
    getGauges(),
    getReadings(),
    getRecentChanges(DAYS).catch(() => []),
    getPolicyStance().catch(() => null),
  ]);

  const earnings = byNextResults(await getEarnings(profile.watchlist).catch(() => [])).filter(
    ({ estimatedNext }) => estimatedNext !== null && daysUntil(estimatedNext) <= RESULTS_WINDOW_DAYS,
  );

  const triggered = readAlerts(profile.alerts, readings).filter(({ isTriggered }) => isTriggered);
  const groups = byDay(changes);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Today</h1>
        <p className="text-muted-foreground">The short version: where things stand, what changed and what is coming.</p>
      </div>
      <DeskSnapshot
        items={[
          { label: "Next Fed meeting", value: stance?.nextMeeting ?? "—" },
          { label: "Triggered alerts", value: `${triggered.length} / ${profile.alerts.length}` },
          { label: "Watchlist", value: profile.watchlist.length },
          { label: "Results · 30 days", value: earnings.length },
        ]}
      />
      <section className="flex flex-col gap-3">
        <h2>Where things stand</h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {gauges.map((reading) => (
            <li key={reading.key} className="min-w-0">
              <GaugeTile reading={reading} />
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Your alerts</h2>
        {triggered.length > 0 ? (
          <ul className="flex flex-col gap-2">
            {triggered.map(({ alert, index, reading, rule }) => (
              <li key={`${alert.target}-${index}`} className="flex flex-wrap items-center gap-2">
                <Badge variant="warning">Triggered</Badge>
                {reading?.name ?? alert.target}: {rule}, now{" "}
                {reading && reading.value !== null ? formatValue(reading.value, reading) : "no data"}.
                {alert.note && ` ${alert.note}`}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-muted-foreground">
            None of your {profile.alerts.length} alerts is triggered.{" "}
            <Link href="/alerts" className="underline underline-offset-4">
              Manage alerts
            </Link>
          </p>
        )}
      </section>
      <section className="flex flex-col gap-3">
        <div>
          <h2>What changed in the last {DAYS} days</h2>
          <p className="text-muted-foreground">Numbers that got a new or revised value, newest first.</p>
        </div>
        {groups.length > 0 ? (
          groups.slice(0, GROUPS_SHOWN).map((group) => (
            <div key={group.name} className="flex flex-col gap-2">
              <h3>Updated on {group.name}</h3>
              <IndicatorTable group={{ ...group, indicators: group.indicators.slice(0, ROWS_SHOWN) }} />
              {group.indicators.length > ROWS_SHOWN && (
                <Link href="/macro/indicators" className="text-sm underline underline-offset-4">
                  And {group.indicators.length - ROWS_SHOWN} more that day. See all indicators
                </Link>
              )}
            </div>
          ))
        ) : (
          <p className="text-muted-foreground">Nothing new arrived in the last {DAYS} days.</p>
        )}
      </section>
      <section className="flex flex-col gap-3">
        <h2>Coming up</h2>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          <li>
            <Card className="h-full">
              <p className="text-sm font-medium">Next Fed decision</p>
              <strong className="text-2xl font-semibold">{stance?.nextMeeting ?? "Unknown"}</strong>
            </Card>
          </li>
          {earnings.map(({ ticker, estimatedNext }) => (
            <li key={ticker}>
              <Card className="h-full">
                <Link href={companyPath(ticker)} className="text-sm font-medium underline-offset-4 hover:underline">
                  {ticker} results, expected around
                </Link>
                <strong className="block text-2xl font-semibold">{estimatedNext}</strong>
              </Card>
            </li>
          ))}
        </ul>
        <Link href="/calendar" className="text-sm underline underline-offset-4">
          Open the economic calendar
        </Link>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Daily checklist</h2>
        <ol className="flex list-decimal flex-col gap-1 ps-5">
          {CHECKLIST.map(({ href, step }) => (
            <li key={href}>
              <Link href={href} className="underline-offset-4 hover:underline">
                {step}
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
