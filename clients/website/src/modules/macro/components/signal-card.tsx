import { Card } from "bokman-ui/card";
import Link from "next/link";
import type { Signal } from "../api/types";
import { formatReading, metricPath } from "../lib/format";
import { ToneBadge } from "./tone-badge";

type SignalCardProps = { signal: Signal };

export function SignalCard({ signal }: SignalCardProps) {
  const { reading, current } = signal;
  return (
    <Link
      href={metricPath(reading.code)}
      className="rounded-xl outline-none focus-visible:ring-1 focus-visible:ring-ring"
    >
      <Card className="flex h-full flex-col gap-2 transition-colors hover:bg-accent">
        <span className="text-sm text-muted-foreground">{reading.name}</span>
        <strong className="text-2xl font-semibold">{formatReading(reading)}</strong>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {current ? <ToneBadge tone={current.tone} label={current.label} /> : <span />}
          <span className="text-xs text-muted-foreground">{reading.latest?.periodDate}</span>
        </div>
      </Card>
    </Link>
  );
}
