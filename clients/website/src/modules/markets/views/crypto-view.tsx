import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { GaugeCard } from "@/modules/macro";
import { getMarketWeather, getPriceMoves } from "../api/get-market-weather";
import { PriceMoveTable } from "../components/price-move-table";

export async function CryptoView() {
  const [gauge, prices] = await Promise.all([getMarketWeather("crypto"), getPriceMoves("crypto")]);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Crypto weather</h1>
        <p className="text-muted-foreground">
          Are money conditions and the mood of investors helping or hurting bitcoin right now?
        </p>
      </div>
      <GaugeCard
        label="What the crypto weather is based on"
        gauge={gauge}
        up={{ label: "Helps bitcoin", tone: "good" }}
        down={{ label: "Hurts bitcoin", tone: "bad" }}
      />
      {prices.length > 0 && (
        <section className="flex flex-col gap-3">
          <div>
            <h2>Crypto prices</h2>
            <p className="text-muted-foreground">Daily closing prices in dollars.</p>
          </div>
          <PriceMoveTable label="Crypto prices" heading="Coin" rates={prices} />
        </section>
      )}
      <section className="flex flex-col gap-3">
        <h2>Bitcoin price</h2>
        <TradingViewWidget
          name="advanced-chart"
          label="Bitcoin price chart"
          config={{
            symbol: "BITSTAMP:BTCUSD",
            interval: "D",
            style: "1",
            timezone: "Etc/UTC",
            allow_symbol_change: true,
          }}
          className="h-[32rem]"
        />
      </section>
      <p className="text-xs text-muted-foreground">
        Crypto has a short history and moves far more than stocks, so these links are weaker than for other markets. Its
        own events, such as halvings, rules and exchange failures, are not in this score. The score describes conditions
        today and does not predict prices. Rules of thumb for learning, not financial advice.
      </p>
    </div>
  );
}
