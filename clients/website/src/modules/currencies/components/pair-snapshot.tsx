import type { CurrencyPair } from "../api/types";
import { formatPoint, formatPeriod } from "../lib/format";

type PairSnapshotProps = { pair: CurrencyPair };

const labels: Record<string, string> = {
  "yield-10y": "10Y yield",
  "policy-rate": "Policy rate",
  "current-account": "Current account / GDP",
  growth: "GDP growth",
  inflation: "Inflation",
  unemployment: "Unemployment",
};

export function PairSnapshot({ pair: { rows, base, quote } }: PairSnapshotProps) {
  const available = Object.keys(labels)
    .map((key) => rows.find((row) => row.key === key))
    .filter((row) => row?.base && row.quote)
    .slice(0, 4);

  if (!available.length) {
    return null;
  }

  return (
    <section aria-label="Latest readings" className="grid grid-cols-2 gap-2 xl:flex">
      {available.map((row) => {
        if (!row?.base || !row.quote) {
          return null;
        }

        const first = formatPeriod(row.base, row.key);
        const second = formatPeriod(row.quote, row.key);

        return (
          <div key={row.key} className="min-w-0 flex-1 border bg-base px-3 py-2">
            <h2 className="mb-1 font-mono text-[11px] font-medium tracking-wide text-muted uppercase">
              {labels[row.key]}
            </h2>
            <div className="flex flex-wrap gap-x-4 font-mono text-lg font-semibold tabular-nums">
              <span className="text-success">{formatPoint(row.base, row)}</span>
              <span className="text-confirmation">{formatPoint(row.quote, row)}</span>
            </div>
            <div className="mt-1 font-mono text-[10px] text-muted">
              {base.iso3} / {quote.iso3} · {first}
              {first !== second && ` / ${second}`}
            </div>
          </div>
        );
      })}
    </section>
  );
}
