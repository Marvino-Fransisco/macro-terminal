import { Card } from "bokman-ui/card";
import { Stat } from "bokman-ui/stat";
import { StatDescription } from "bokman-ui/stat-description";
import { StatLabel } from "bokman-ui/stat-label";
import { StatValue } from "bokman-ui/stat-value";
import Link from "next/link";
import type { Signal } from "../api/types";
import { formatReading, metricPath } from "../lib/format";
import { ToneBadge } from "./tone-badge";

type SignalCardProps = { signal: Signal };

export function SignalCard({ signal }: SignalCardProps) {
  const { reading, current } = signal;

  return (
    <Link href={metricPath(reading.code)} className="outline-none focus-visible:ring-1 focus-visible:ring-ring">
      <Card className="flex h-full flex-col gap-2 transition-colors hover:bg-accent">
        <Stat>
          <StatLabel>{reading.name}</StatLabel>
          <StatValue>{formatReading(reading)}</StatValue>
        </Stat>
        <div className="flex flex-wrap items-center justify-between gap-2">
          {current ? <ToneBadge tone={current.tone} label={current.label} /> : <span />}
          <StatDescription>{reading.latest?.periodDate}</StatDescription>
        </div>
      </Card>
    </Link>
  );
}
