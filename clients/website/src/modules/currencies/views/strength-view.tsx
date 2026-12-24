import { DeskSnapshot } from "@/components/shared/desk-snapshot";
import { cn } from "bokman-ui/util";
import Link from "next/link";
import { getCurrencies } from "../api/get-currencies";
import { PairList } from "../components/pair-list";
import { RateGapMap } from "../components/rate-gap-map";
import { ScoreMethod } from "../components/score-method";
import { SourceNote } from "../components/source-note";
import { StrengthTable } from "../components/strength-table";
import { byScore, findFactor, widestPairs } from "../lib/ranking";

const GROUPS = [
  { key: "majors", label: "Majors" },
  { key: "all", label: "All currencies" },
];

type StrengthViewProps = { show?: string };

export async function StrengthView({ show }: StrengthViewProps) {
  const currencies = await getCurrencies();
  const majors = byScore(currencies.filter(({ isMajor }) => isMajor));
  const current = show === "all" ? "all" : "majors";
  const rateOf = (item: (typeof majors)[number]) => findFactor(item, "policy-rate")?.latest?.value;

  const visible = current === "all" ? byScore(currencies) : majors;
  const scored = visible.filter(({ score }) => score !== null);
  const highest = scored[0];
  const lowest = scored.at(-1);
  const pairs = widestPairs(majors);

  const gaps = majors.map((base) => ({
    label: base.currency ?? base.name,
    values: majors.map((quote) => {
      const [high, low] = [rateOf(base), rateOf(quote)];

      return high === undefined || low === undefined ? null : high - low;
    }),
  }));

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1>Currency strength</h1>
            <p className="text-muted-foreground">Which economies give their currency the best support right now.</p>
          </div>
          <nav className="flex gap-1" aria-label="Currencies shown">
            {GROUPS.map(({ key, label }) => (
              <Link
                key={key}
                href={`/currencies?show=${key}`}
                aria-current={key === current ? "true" : undefined}
                className={cn("px-3 py-1.5 text-sm font-medium hover:bg-accent", key === current && "bg-light")}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <DeskSnapshot
          items={[
            { label: "Scored", value: `${scored.length} / ${visible.length}` },
            { label: "Highest score", value: highest?.score ?? "—", detail: highest?.name ?? "No data" },
            { label: "Lowest score", value: lowest?.score ?? "—", detail: lowest?.name ?? "No data" },
            {
              label: "Major spread",
              value: pairs[0] ? `${pairs[0].gap} pts` : "—",
              detail: pairs[0] ? `${pairs[0].strong.currency} / ${pairs[0].weak.currency}` : "Not enough data",
            },
          ]}
        />
        <StrengthTable currencies={visible} />
        {currencies[0] && <ScoreMethod factors={currencies[0].factors} />}
      </section>
      <section className="flex flex-col gap-4">
        <div>
          <h2>Widest gaps between majors</h2>
          <p className="text-muted-foreground">Open a pair to see what is behind the gap.</p>
        </div>
        {pairs.length ? (
          <PairList pairs={pairs} />
        ) : (
          <p className="text-muted">Two scored majors are needed to compare strength.</p>
        )}
      </section>
      <section className="flex flex-col gap-4">
        <div>
          <h2>Interest rate gaps</h2>
          <p className="text-muted-foreground">
            The rate of the row minus the rate of the column, in points. Above zero, holding the row currency pays more.
          </p>
        </div>
        <RateGapMap columns={gaps.map(({ label }) => label)} rows={gaps} />
      </section>
      <SourceNote />
    </div>
  );
}
