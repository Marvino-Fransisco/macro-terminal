import { GaugeCard } from "@/modules/macro";
import { getValuation } from "../api/get-market-gauges";

export async function ValuationView() {
  const gauge = await getValuation();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Are stocks cheap or expensive?</h1>
        <p className="text-muted-foreground">
          Compares what US company shares cost with what the companies earn, the size of the economy and what safe bonds
          pay.
        </p>
      </div>
      <GaugeCard
        label="What the valuation is based on"
        gauge={gauge}
        up={{ label: "Cheap", tone: "good" }}
        down={{ label: "Expensive", tone: "bad" }}
      />
      <p className="text-xs text-muted-foreground">
        Share values and profits cover all US non-financial companies, from the Fed&apos;s quarterly accounts, not the
        S&amp;P 500. They arrive about ten weeks after each quarter ends. Valuation says little about the next months:
        expensive markets can stay expensive for years. Rules of thumb for learning, not financial advice.
      </p>
    </div>
  );
}
