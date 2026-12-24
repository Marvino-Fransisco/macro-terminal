import { Card } from "bokman-ui/card";
import Link from "next/link";
import { ScoreMeter } from "@/modules/macro";
import type { GaugeReading } from "@/modules/workspace";

type GaugeTileProps = { reading: GaugeReading };

export function GaugeTile({ reading: { name, href, gauge } }: GaugeTileProps) {
  return (
    <Card className="flex h-full flex-col gap-2 border-t-2 border-t-confirmation p-3">
      <Link
        href={href}
        className="font-mono text-xs font-medium uppercase tracking-wider underline-offset-4 hover:underline"
      >
        {name}
      </Link>
      {gauge?.band && gauge.score !== null ? (
        <>
          <ScoreMeter label={name} score={gauge.score} tone={gauge.band.tone} />
          <strong className="text-sm font-semibold">{gauge.band.label}</strong>
          <p className="text-sm text-muted-foreground">{gauge.band.meaning}</p>
        </>
      ) : (
        <p className="text-muted-foreground">Not enough data yet.</p>
      )}
    </Card>
  );
}
