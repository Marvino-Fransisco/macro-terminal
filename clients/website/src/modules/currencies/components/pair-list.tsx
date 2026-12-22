import { Card } from "bokman-ui/card";
import Link from "next/link";
import { comparePath } from "../lib/format";
import type { RankedPair } from "../lib/ranking";

type PairListProps = { pairs: RankedPair[] };

export function PairList({ pairs }: PairListProps) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {pairs.map(({ strong, weak, gap }) => (
        <li key={`${strong.iso3}-${weak.iso3}`}>
          <Link
            href={comparePath(strong.iso3, weak.iso3)}
            className="outline-none focus-visible:ring-1 focus-visible:ring-ring"
          >
            <Card className="flex items-center justify-between gap-3 transition-colors hover:bg-accent">
              <span>
                <strong className="font-semibold">{strong.currency}</strong> over {weak.currency}
              </span>
              <span className="text-sm text-muted-foreground">{gap} points apart</span>
            </Card>
          </Link>
        </li>
      ))}
    </ul>
  );
}
