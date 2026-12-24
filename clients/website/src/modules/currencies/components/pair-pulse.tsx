import { Activity, ArrowRightLeft } from "lucide-react";
import type { CurrencyPair } from "../api/types";
import { describeVerdict } from "../lib/verdict";
import { ScoreBar } from "./score-bar";

const BASIS_POINTS = 100;

type PairPulseProps = { pair: CurrencyPair };

export function PairPulse({ pair }: PairPulseProps) {
  const { base, quote, rows } = pair;
  const covered = rows.filter((row) => row.base && row.quote);
  const weight = covered.reduce((sum, row) => sum + row.weight, 0);
  const bond = covered.find((row) => row.key === "yield-10y");

  const spread =
    bond?.base && bond.quote && bond.base.periodDate === bond.quote.periodDate
      ? (bond.base.value - bond.quote.value) * BASIS_POINTS
      : null;

  return (
    <section className="flex min-w-0 flex-col border bg-base">
      <h2 className="flex items-center gap-2 border-b px-4 py-3 text-sm font-semibold">
        <Activity size={16} className="text-success" /> Currency strength
      </h2>
      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
        <div className="grid grid-cols-2 gap-3">
          {[base, quote].map((side, index) => (
            <div key={index === 0 ? "base" : "quote"} className="min-w-0">
              <div className={index === 0 ? "text-success" : "text-confirmation"}>
                <strong className="font-mono text-2xl">{side.currency ?? side.iso3}</strong>
              </div>
              <div className="mb-2 text-xs text-muted">{side.name}</div>
              {side.score === null ? (
                <span className="font-mono text-xs text-muted">— / 100</span>
              ) : (
                <ScoreBar name={side.name} score={side.score} />
              )}
            </div>
          ))}
        </div>
        {spread !== null && (
          <div className="flex items-center justify-between gap-2 border-y py-3 font-mono">
            <div className="text-xs">
              10Y yield spread
              <span className="mt-1 block text-[10px] text-muted">
                {base.iso3} − {quote.iso3} · {bond?.base?.periodDate.slice(0, 7)}
              </span>
            </div>
            <strong className="text-lg tabular-nums">
              {spread > 0 ? "+" : ""}
              {spread.toFixed(2)} bp
            </strong>
          </div>
        )}
        <div className="border-l-2 border-warning bg-warning px-3 py-2 text-warning">
          <div className="mb-1 font-mono text-[10px] tracking-widest uppercase">Model verdict</div>
          <p className="text-sm font-medium">{describeVerdict(pair)}</p>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs">
            <ArrowRightLeft size={14} className="text-muted" />
            Comparable factors
            <strong className="ml-auto font-mono">
              {covered.length} / {rows.length}
            </strong>
          </div>
          <div className="flex gap-1" aria-hidden="true">
            {rows.map((row) => (
              <span
                key={row.key}
                title={row.name}
                className={row.base && row.quote ? "h-2 flex-1 bg-(--text-success)" : "h-2 flex-1 bg-light"}
              />
            ))}
          </div>
          <div className="flex justify-between text-xs">
            Shared scoring weight <strong className="font-mono">{weight}%</strong>
          </div>
          <p className="text-xs leading-relaxed text-muted">
            Only weighted factors count toward strength. Context indicators are shown separately in the matrix.
          </p>
        </div>
      </div>
    </section>
  );
}
