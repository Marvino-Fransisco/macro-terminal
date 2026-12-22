import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { GaugeCard } from "@/modules/macro";
import { getMarketWeather, getPriceMoves } from "../api/get-market-weather";
import { PriceMoveTable } from "../components/price-move-table";

export async function DollarView() {
  const [gauge, rates] = await Promise.all([getMarketWeather("dollar"), getPriceMoves("fx")]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Dollar weather</h1>
        <p className="text-muted-foreground">
          Are US interest rates and the mood of investors helping or hurting the dollar right now?
        </p>
      </div>
      <GaugeCard
        label="What the dollar weather is based on"
        gauge={gauge}
        up={{ label: "Helps the dollar", tone: "good" }}
        down={{ label: "Hurts the dollar", tone: "bad" }}
      />
      {rates.length > 0 && (
        <section className="flex flex-col gap-3">
          <div>
            <h2>Exchange rates</h2>
            <p className="text-muted-foreground">
              Daily rates published by the Fed. EUR/USD up means a weaker dollar; USD/JPY up means a stronger one.
            </p>
          </div>
          <PriceMoveTable label="Exchange rates" heading="Rate" rates={rates} />
        </section>
      )}
      <section className="flex flex-col gap-3">
        <h2>Dollar index</h2>
        <TradingViewWidget
          name="advanced-chart"
          label="Dollar index chart"
          config={{ symbol: "CAPITALCOM:DXY", interval: "D", style: "1", timezone: "Etc/UTC" }}
          className="h-[32rem]"
        />
      </section>
      <p className="text-xs text-muted-foreground">
        The Fed publishes its exchange rates about a week late, so the table is not live; use the chart for today. The
        score describes conditions today and does not predict prices. Rules of thumb for learning, not financial advice.
      </p>
    </div>
  );
}
