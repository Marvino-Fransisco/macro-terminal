import { Card } from "bokman-ui/card";
import { cn } from "bokman-ui/util";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTerminal } from "../api/get-terminal";
import { ThesisCard } from "../components/thesis-card";
import { formatReading } from "../lib/format";

type ScenariosViewProps = { market?: string };

export async function ScenariosView({ market = "stocks" }: ScenariosViewProps) {
  const { markets } = await getTerminal();
  const selected = markets.find(({ code }) => code === market);
  if (!selected) {
    notFound();
  }
  const { tilt, prices, theses } = selected;
  return (
    <div className="flex flex-col gap-6 py-8">
      <h1>Theses and antitheses</h1>
      <nav className="flex flex-wrap gap-1" aria-label="Market">
        {markets.map(({ code, name }) => (
          <Link
            key={code}
            href={`/macro/scenarios?market=${code}`}
            aria-current={code === market ? "page" : undefined}
            className={cn("rounded-lg px-3 py-1.5 text-sm font-medium hover:bg-accent", code === market && "bg-muted")}
          >
            {name}
          </Link>
        ))}
      </nav>
      <Card variant="muted" className="flex flex-col gap-2 text-sm">
        <p className="text-base font-semibold">
          {selected.code === "forex" ? "US dollar" : selected.name}: {tilt.label.toLowerCase()} from the data (
          {tilt.score > 0 && "+"}
          {tilt.score})
        </p>
        <p>{prices.map((reading) => `${reading.name} ${formatReading(reading)}`).join(" · ")}</p>
        <ul className="text-muted-foreground">
          {tilt.effects.map(({ reason, weight }) => (
            <li key={reason}>
              {weight > 0 ? "+" : "−"} {reason}
            </li>
          ))}
        </ul>
      </Card>
      {theses.map((thesis) => (
        <ThesisCard key={thesis.title} thesis={thesis} />
      ))}
    </div>
  );
}
