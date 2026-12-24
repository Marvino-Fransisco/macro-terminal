import { PanelsTopLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { getCountries } from "../api/get-countries";
import { getCurrencyPair } from "../api/get-currency-pair";
import { getRateHistory } from "../api/get-rate-history";
import type { Currency } from "../api/types";
import { PairPicker } from "../components/pair-picker";
import { PairPulse } from "../components/pair-pulse";
import { PairSnapshot } from "../components/pair-snapshot";
import { PairTable } from "../components/pair-table";
import { RateChart } from "../components/rate-chart";
import { SourceNote } from "../components/source-note";
import { currencyLabel } from "../lib/format";
import { pairSymbol } from "../lib/pair-symbol";
import { describeCarry } from "../lib/verdict";

type CompareViewProps = { base?: string; quote?: string };

async function history(sides: Currency[], code: Parameters<typeof getRateHistory>[1]) {
  const series = await Promise.all(
    sides.map(async (side, index) => ({
      isQuote: index === 1,
      name: currencyLabel(side),
      points: await getRateHistory(side, code).catch(() => []),
    })),
  );

  return series.filter(({ points }) => points.length > 0);
}

export async function CompareView({ base = "USA", quote = "DEU" }: CompareViewProps) {
  const countries = await getCountries();

  if (![base, quote].every((code) => countries.some(({ iso3 }) => iso3 === code))) {
    notFound();
  }

  const pair = await getCurrencyPair(base, quote);
  const sides = [pair.base, pair.quote];
  const [yields, rates] = await Promise.all([history(sides, "GOV_YIELD_10Y"), history(sides, "CENTRAL_BANK_RATE")]);
  const symbol = pairSymbol(pair.base, pair.quote);
  const carry = describeCarry(pair);

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="mb-1 flex items-center gap-2 font-mono text-[11px] tracking-widest text-muted uppercase">
            <PanelsTopLeft size={14} className="text-success" /> FX desk / Country comparison
          </div>
          <h1 className="flex items-baseline gap-3 font-mono text-2xl">
            <span className="text-success">{pair.base.currency ?? base}</span>
            <span className="text-sm font-normal text-muted">vs</span>
            <span className="text-confirmation">{pair.quote.currency ?? quote}</span>
          </h1>
        </div>
        <PairPicker
          base={pair.base.iso3}
          quote={pair.quote.iso3}
          options={countries.map(({ iso3, name }) => ({ id: iso3, label: name }))}
        />
      </div>
      <PairSnapshot pair={pair} />
      <div className="grid gap-3 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <RateChart key={`${base}:${quote}`} yields={yields} rates={rates} />
        <PairPulse pair={pair} />
      </div>
      {carry && <p>{carry}</p>}
      <PairTable pair={pair} />
      {symbol && (
        <section className="flex flex-col gap-2">
          <h2 className="font-mono text-sm">{symbol.split(":")[1]} · Price chart</h2>
          <TradingViewWidget
            name="advanced-chart"
            label={`${symbol.split(":")[1]} price chart`}
            config={{ symbol, interval: "D", style: "1", timezone: "Etc/UTC", allow_symbol_change: true }}
            className="h-[32rem]"
          />
        </section>
      )}
      <div className="space-y-2 text-muted">
        {sides.map(
          (side, index) =>
            side.peg && (
              <p key={index === 0 ? "base" : "quote"}>
                {side.name} ties its currency to {side.peg}, so the central bank limits how far it moves.
              </p>
            ),
        )}
        {sides.some(({ currency, isMajor }) => currency && !isMajor) && (
          <p>Smaller currencies often pay more because they can fall fast. The score does not measure that risk.</p>
        )}
        <p className="text-xs">
          Scores compare the latest data, not what markets have already priced in. They are not a signal to buy or sell.
        </p>
        <SourceNote />
      </div>
    </div>
  );
}
