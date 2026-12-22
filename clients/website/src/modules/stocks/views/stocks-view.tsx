import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { GaugeCard } from "@/modules/macro";
import { getStockWeather } from "../api/get-stock-weather";

export async function StocksView() {
  const gauge = await getStockWeather();

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Stock market weather</h1>
        <p className="text-muted-foreground">Is the economy helping or hurting US stocks right now?</p>
      </div>
      <GaugeCard
        label="What the stock weather is based on"
        gauge={gauge}
        up={{ label: "Helps", tone: "good" }}
        down={{ label: "Hurts", tone: "bad" }}
      />
      <section className="flex flex-col gap-4">
        <div>
          <h2>S&amp;P 500 today</h2>
          <p className="text-muted-foreground">Bigger boxes are bigger companies, grouped by sector.</p>
        </div>
        <TradingViewWidget
          name="stock-heatmap"
          label="S&P 500 heat map"
          config={{
            dataSource: "SPX500",
            grouping: "sector",
            blockSize: "market_cap_basic",
            blockColor: "change",
            hasTopBar: false,
            isZoomEnabled: true,
            hasSymbolTooltip: true,
          }}
          className="h-[36rem]"
        />
      </section>
      <p className="text-xs text-muted-foreground">
        The score adds up each line by its weight. It describes conditions today and does not predict prices. Rules of
        thumb for learning, not financial advice.
      </p>
    </div>
  );
}
