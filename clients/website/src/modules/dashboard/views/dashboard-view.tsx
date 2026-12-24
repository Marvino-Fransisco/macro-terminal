import { DeskSnapshot } from "@/components/shared/desk-snapshot";
import { EmptyState } from "bokman-ui/empty-state";
import { getIndicators } from "@/modules/macro";
import { ActionError, GAUGE_PREFIX, getGauges, getProfile, getReadings } from "@/modules/workspace";
import { ChartTile } from "../components/chart-tile";
import { CustomizePanel } from "../components/customize-panel";
import { GaugeTile } from "../components/gauge-tile";
import { IndicatorTile } from "../components/indicator-tile";

const BACK = "/dashboard";

type DashboardViewProps = { error?: string | undefined };

export async function DashboardView({ error }: DashboardViewProps) {
  const [{ pins }, groups, gauges, readings] = await Promise.all([
    getProfile(),
    getIndicators().catch(() => []),
    getGauges(),
    getReadings(),
  ]);

  const indicators = groups.flatMap((group) => group.indicators);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>My dashboard</h1>
        <p className="text-muted-foreground">The numbers, scores and charts you chose to see every day.</p>
      </div>
      <DeskSnapshot
        items={[
          { label: "Pinned items", value: pins.length },
          { label: "Scores", value: pins.filter(({ kind }) => kind === "gauge").length },
          { label: "Indicators", value: pins.filter(({ kind }) => kind === "indicator").length },
          { label: "Charts", value: pins.filter(({ kind }) => kind === "chart").length },
        ]}
      />
      <ActionError error={error} />
      {pins.length > 0 ? (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {pins.map(({ kind, reference }) => {
            const gauge = gauges.find(({ key }) => key === reference);
            const indicator = indicators.find(({ code }) => code === reference);

            return (
              <li key={`${kind}-${reference}`} className="min-w-0">
                {kind === "chart" && <ChartTile ticker={reference} />}
                {kind === "gauge" && gauge && <GaugeTile reading={gauge} />}
                {kind === "indicator" && indicator && <IndicatorTile indicator={indicator} />}
              </li>
            );
          })}
        </ul>
      ) : (
        <EmptyState
          title="Nothing on your dashboard yet"
          description="Open the panel below and add the scores, numbers and charts you check most."
        />
      )}
      <CustomizePanel
        pins={pins}
        scores={readings.filter(({ target }) => target.startsWith(GAUGE_PREFIX))}
        groups={groups}
        back={BACK}
      />
    </div>
  );
}
