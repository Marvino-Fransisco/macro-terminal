import { Card } from "bokman-ui/card";
import Link from "next/link";
import { formatSigned, ToneBadge } from "@/modules/macro";
import type { GaugeReading } from "@/modules/workspace";

const SCORE = { unit: "", decimals: 0 };

type GaugeTileProps = { reading: GaugeReading };

export function GaugeTile({ reading: { name, href, gauge } }: GaugeTileProps) {
  return (
    <Card className="flex h-full flex-col gap-2">
      <Link href={href} className="text-sm font-medium underline-offset-4 hover:underline">
        {name}
      </Link>
      {gauge?.band && gauge.score !== null ? (
        <>
          <strong className="text-2xl font-semibold">{gauge.band.label}</strong>
          <div>
            <ToneBadge tone={gauge.band.tone} label={`Score ${formatSigned(gauge.score, SCORE)}`} />
          </div>
          <p className="text-sm text-muted-foreground">{gauge.band.meaning}</p>
        </>
      ) : (
        <p className="text-muted-foreground">Not enough data yet.</p>
      )}
    </Card>
  );
}
