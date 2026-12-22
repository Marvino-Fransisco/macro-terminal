import Link from "next/link";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { GaugeCard } from "@/modules/macro";
import { getMarketWeather } from "../api/get-market-weather";

export async function GoldView() {
  const gauge = await getMarketWeather("gold");

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1>Gold weather</h1>
        <p className="text-muted-foreground">
          Are interest rates, the dollar and the mood of investors helping or hurting gold right now?
        </p>
      </div>
      <GaugeCard
        label="What the gold weather is based on"
        gauge={gauge}
        up={{ label: "Helps gold", tone: "good" }}
        down={{ label: "Hurts gold", tone: "bad" }}
      />
      <section className="flex flex-col gap-3">
        <h2>Gold price</h2>
        <TradingViewWidget
          name="advanced-chart"
          label="Gold price chart"
          config={{ symbol: "OANDA:XAUUSD", interval: "D", style: "1", timezone: "Etc/UTC" }}
          className="h-[32rem]"
        />
      </section>
      <p>
        <Link href="/macro/scenarios" className="underline underline-offset-4">
          See the what-if scenarios for gold
        </Link>
      </p>
      <p className="text-xs text-muted-foreground">
        Gold pays no interest, so it tends to fall when safe bonds pay more after inflation and to rise when they pay
        less. Central bank buying and wars also move it and are not in this score. The score describes conditions today
        and does not predict prices. Rules of thumb for learning, not financial advice.
      </p>
    </div>
  );
}
