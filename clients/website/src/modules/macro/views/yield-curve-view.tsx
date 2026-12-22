import { Card } from "bokman-ui/card";
import { EmptyState } from "bokman-ui/empty-state";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import { getYieldCurve } from "../api/get-yield-curve";
import { CurveMoveCard } from "../components/curve-move-card";
import { YieldCurveChart } from "../components/yield-curve-chart";
import { describeCurve, yieldSpread } from "../lib/curve-shape";

const SPREADS = [
  { long: "10Y", short: "2Y", note: "The spread traders quote most" },
  { long: "10Y", short: "3M", note: "The spread the New York Fed uses for recession odds" },
];

export async function YieldCurveView() {
  const { lines } = await getYieldCurve();
  const [latest] = lines;
  const drawn = lines.filter(({ points }) => points.length > 1);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>US yield curve</h1>
        <p className="text-muted-foreground">What the US government pays to borrow, from one month to 30 years.</p>
      </div>
      {latest && drawn.length > 0 ? (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            {SPREADS.map(({ long, short, note }) => {
              const spread = yieldSpread(latest, long, short);
              const { title, meaning } = describeCurve(spread);

              return (
                <Card key={short} className="flex flex-col gap-2">
                  <Stat>
                    <StatLabel>
                      {long} minus {short}
                    </StatLabel>
                    <StatValue>
                      {spread === null ? "No data" : `${spread > 0 ? "+" : ""}${spread.toFixed(2)} pts`}
                    </StatValue>
                    <StatDescription>{note}</StatDescription>
                  </Stat>
                  <p>
                    <strong className="font-semibold">{title}.</strong> {meaning}
                  </p>
                </Card>
              );
            })}
          </div>
          <CurveMoveCard latest={latest} earlier={lines[1]} />
          <Card>
            <YieldCurveChart lines={drawn} />
          </Card>
          <p className="text-xs text-muted-foreground">Source: US Department of the Treasury, daily par yields.</p>
        </>
      ) : (
        <EmptyState title="No yields yet" description="Seed the Treasury series and let the worker run." />
      )}
    </div>
  );
}
