import { Card } from "bokman-ui/card";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { GaugeCard } from "@/modules/macro";
import { getMarketMood } from "../api/get-market-gauges";

export async function MoodView() {
  const { gauge, breadth } = await getMarketMood();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Market mood</h1>
        <p className="text-muted-foreground">
          Are investors scared or relaxed? Extremes on either side tend not to last.
        </p>
      </div>
      <GaugeCard
        label="What the mood is based on"
        gauge={gauge}
        up={{ label: "Greed", tone: "good" }}
        down={{ label: "Fear", tone: "bad" }}
      />
      {breadth && (
        <section className="flex flex-col gap-3">
          <div>
            <h2>How broad is the move?</h2>
            <p className="text-muted-foreground">
              A rally carried by few sectors is weaker than one where most take part. Over the {breadth.months} months
              to {breadth.month}:
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Card>
              <Stat>
                <StatLabel>Sectors that rose</StatLabel>
                <StatValue>
                  {breadth.rising} of {breadth.total}
                </StatValue>
                <StatDescription>Sectors with a gain over the period</StatDescription>
              </Stat>
            </Card>
            <Card>
              <Stat>
                <StatLabel>Sectors that beat the market</StatLabel>
                <StatValue>
                  {breadth.beating} of {breadth.total}
                </StatValue>
                <StatDescription>Few winners means a narrow market</StatDescription>
              </Stat>
            </Card>
          </div>
        </section>
      )}
      <section className="flex flex-col gap-4">
        <div>
          <h2>Biggest movers today</h2>
          <p className="text-muted-foreground">The US stocks that rose, fell and traded the most.</p>
        </div>
        <TradingViewWidget
          name="hotlists"
          label="Biggest movers"
          config={{ exchange: "US", showChart: true, dateRange: "12M", isTransparent: true }}
          className="h-[34rem]"
        />
      </section>
      <p className="text-xs text-muted-foreground">
        Sector returns come from the Kenneth R. French Data Library and arrive one to two months late. Stock-by-stock
        breadth and the put/call ratio have no free feed, so they are not shown. Rules of thumb for learning, not
        financial advice.
      </p>
    </div>
  );
}
