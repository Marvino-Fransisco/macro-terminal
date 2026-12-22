import { cn } from "bokman-ui/util";
import Link from "next/link";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { SYMBOLS, toSymbol } from "../lib/symbols";

const CURRENCIES = ["EUR", "USD", "JPY", "GBP", "CHF", "AUD", "CAD", "NZD"];

type MarketsViewProps = { symbol?: string };

export function MarketsView({ symbol }: MarketsViewProps) {
  const current = toSymbol(symbol);

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-4">
        <div>
          <h1>Price charts</h1>
          <p className="text-muted-foreground">Click the symbol inside the chart to search for any other market.</p>
        </div>
        <nav className="flex flex-wrap gap-1" aria-label="Market">
          {SYMBOLS.map(({ symbol: item, label }) => (
            <Link
              key={item}
              href={`/markets?${new URLSearchParams({ symbol: item }).toString()}`}
              aria-current={item === current ? "true" : undefined}
              className={cn("px-3 py-1.5 text-sm font-medium hover:bg-accent", item === current && "bg-light")}
            >
              {label}
            </Link>
          ))}
        </nav>
        <TradingViewWidget
          name="advanced-chart"
          label="Price chart"
          config={{
            symbol: current,
            interval: "D",
            style: "1",
            timezone: "Etc/UTC",
            allow_symbol_change: true,
            hide_side_toolbar: false,
          }}
          className="h-[40rem]"
        />
      </section>
      <section className="flex flex-col gap-4">
        <div>
          <h2>Currency moves today</h2>
          <p className="text-muted-foreground">How each currency moved against the others, from live prices.</p>
        </div>
        <TradingViewWidget
          name="forex-heat-map"
          label="Currency moves today"
          config={{ currencies: CURRENCIES }}
          className="h-[28rem]"
        />
      </section>
    </div>
  );
}
