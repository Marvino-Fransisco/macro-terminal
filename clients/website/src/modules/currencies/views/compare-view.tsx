import { Card } from "bokman-ui/card";
import { notFound } from "next/navigation";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { getCountries } from "../api/get-countries";
import { getCurrencyPair } from "../api/get-currency-pair";
import { getRateHistory } from "../api/get-rate-history";
import { PairPicker } from "../components/pair-picker";
import { PairTable } from "../components/pair-table";
import { RateChart } from "../components/rate-chart";
import { ScoreBar } from "../components/score-bar";
import { SourceNote } from "../components/source-note";
import { currencyLabel } from "../lib/format";
import { pairSymbol } from "../lib/pair-symbol";
import { describeCarry, describeVerdict } from "../lib/verdict";

type CompareViewProps = { base?: string; quote?: string };

export async function CompareView({ base = "USA", quote = "DEU" }: CompareViewProps) {
  const countries = await getCountries();

  if (![base, quote].every((code) => countries.some(({ iso3 }) => iso3 === code))) {
    notFound();
  }

  const pair = await getCurrencyPair(base, quote);
  const sides = [pair.base, pair.quote];
  const histories = await Promise.all(sides.map(getRateHistory));
  const series = sides.map((side, index) => ({ name: currencyLabel(side), points: histories[index] ?? [] }));
  const drawn = series.filter(({ points }) => points.length > 0);
  const symbol = pairSymbol(pair.base, pair.quote);
  const carry = describeCarry(pair);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1>Compare two countries</h1>
          <p className="text-muted-foreground">See whose economy supports its currency more.</p>
        </div>
        <PairPicker
          base={pair.base.iso3}
          quote={pair.quote.iso3}
          options={countries.map(({ iso3, name }) => ({ id: iso3, label: name }))}
        />
      </div>
      <Card className="flex flex-col gap-4">
        <h2>{describeVerdict(pair)}</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {sides.map((side, index) => (
            <div key={index === 0 ? "base" : "quote"} className="flex flex-col gap-1 text-sm">
              {currencyLabel(side)}
              <ScoreBar name={side.name} score={side.score} />
              {side.peg && (
                <span>Its currency is tied to {side.peg}, so the central bank limits how far it moves.</span>
              )}
            </div>
          ))}
        </div>
        {carry && <p>{carry}</p>}
        {sides.some(({ currency, isMajor }) => currency && !isMajor) && (
          <p>Smaller currencies often pay more because they can fall fast. The score does not measure that risk.</p>
        )}
        <p className="text-muted-foreground">
          The score compares the latest data. Traders have already priced in what they expect, so this is a starting
          point, not a signal to buy or sell.
        </p>
      </Card>
      <PairTable pair={pair} />
      {drawn.length > 0 && (
        <section className="flex flex-col gap-3">
          <h2>Central bank rates</h2>
          <RateChart series={drawn} />
        </section>
      )}
      {symbol && (
        <section className="flex flex-col gap-3">
          <h2>Price chart</h2>
          <TradingViewWidget
            name="advanced-chart"
            label={`${symbol.split(":")[1]} price chart`}
            config={{ symbol, interval: "D", style: "1", timezone: "Etc/UTC", allow_symbol_change: true }}
            className="h-[32rem]"
          />
        </section>
      )}
      <SourceNote />
    </div>
  );
}
