import { getReleaseReactions } from "../api/get-release-reactions";
import { ReleaseCard } from "../components/release-card";

export async function ReleasesView() {
  const { typicalSize, from, to, releases } = await getReleaseReactions();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>How stocks react to big releases</h1>
        <p className="text-muted-foreground">
          What the S&amp;P 500 did on past inflation, jobs and Fed days.
          {from && to && ` Prices run from ${from} to ${to}.`}
        </p>
      </div>
      {releases.map((release) => (
        <ReleaseCard key={release.code} release={release} typicalSize={typicalSize} />
      ))}
      <p className="text-xs text-muted-foreground">
        Moves are from the close before to the close on the day, so other news that day counts too. Results are compared
        with the month before, not with what economists expected, because there is no free source for forecasts. Reports
        use today&apos;s revised numbers. Not financial advice.
      </p>
    </div>
  );
}
