import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { GaugeCard } from "@/modules/macro";
import { getMarketWeather, getPriceMoves } from "../api/get-market-weather";
import { PriceMoveTable } from "../components/price-move-table";

export async function OilView() {
  const [gauge, prices] = await Promise.all([getMarketWeather("oil"), getPriceMoves("energy")]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Oil weather</h1>
        <p className="text-muted-foreground">
          Are demand, the dollar and the mood of investors helping or hurting the oil price right now?
        </p>
      </div>
      <GaugeCard
        label="What the oil weather is based on"
        gauge={gauge}
        up={{ label: "Helps oil", tone: "good" }}
        down={{ label: "Hurts oil", tone: "bad" }}
      />
      {prices.length > 0 && (
        <section className="flex flex-col gap-3">
          <div>
            <h2>Energy prices</h2>
            <p className="text-muted-foreground">
              Daily prices in dollars: oil per barrel, gas per million British thermal units.
            </p>
          </div>
          <PriceMoveTable label="Energy prices" heading="Price" rates={prices} />
        </section>
      )}
      <section className="flex flex-col gap-3">
        <h2>Oil price</h2>
        <TradingViewWidget
          name="advanced-chart"
          label="Oil price chart"
          config={{ symbol: "TVC:USOIL", interval: "D", style: "1", timezone: "Etc/UTC", allow_symbol_change: true }}
          className="h-[32rem]"
        />
      </section>
      <p className="text-xs text-muted-foreground">
        Supply is not in this score: OPEC decisions, wars and US stockpiles move oil at least as much as demand does.
        Prices arrive about a week late; use the chart for today. The score describes conditions today and does not
        predict prices. Rules of thumb for learning, not financial advice.
      </p>
    </div>
  );
}
