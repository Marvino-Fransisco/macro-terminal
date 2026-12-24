import { Card } from "bokman-ui/card";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { Gauge, Tone } from "../api/types";
import { ScoreMeter } from "./score-meter";
import { formatValue } from "../lib/format";
import { ToneBadge } from "./tone-badge";

type Side = { label: string; tone: Tone };
type GaugeCardProps = { label: string; gauge: Gauge; up: Side; down: Side };

export function GaugeCard({ label, gauge: { score, band, parts }, up, down }: GaugeCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      {score !== null && band ? (
        <div className="grid items-center gap-4 lg:grid-cols-[minmax(180px,1fr)_2fr_1fr]">
          <ScoreMeter label="Overall score" score={score} tone={band.tone} />
          <div className="space-y-1">
            <h2>{band.label}</h2>
            <p className="text-muted">{band.meaning}</p>
          </div>
          <dl className="grid grid-cols-2 gap-2 border bg-background p-3 font-mono text-xs">
            {[
              { ...up, count: parts.filter(({ vote }) => vote !== null && vote > 0).length },
              { ...down, count: parts.filter(({ vote }) => vote !== null && vote < 0).length },
            ].map(({ label: side, tone, count }) => (
              <div key={side}>
                <dt>
                  <ToneBadge label={side} tone={tone} />
                </dt>
                <dd className="mt-1 text-xl">{count}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          <h2>Not enough data for a score</h2>
          <p className="text-muted-foreground">
            Most of these numbers come from FRED, which needs a free API key. The parts that have data are shown below.
          </p>
        </div>
      )}
      <div className="min-w-0 overflow-x-auto">
        <Table aria-label={label}>
          <thead>
            <TableRow>
              <TableHead>What it looks at</TableHead>
              <TableHead>Now</TableHead>
              <TableHead>What it says</TableHead>
              <TableHead>Weight</TableHead>
            </TableRow>
          </thead>
          <TableBody>
            {parts.map(({ key, name, point, unit, decimals, vote, reason, weight }) => (
              <TableRow key={key}>
                <TableCell className="font-medium">{name}</TableCell>
                <TableCell className="whitespace-nowrap font-mono tabular-nums">
                  {point ? formatValue(point.value, { unit, decimals }) : "No data"}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap items-center gap-2">
                    {vote !== null && vote > 0 && <ToneBadge {...up} />}
                    {vote !== null && vote < 0 && <ToneBadge {...down} />}
                    {vote === 0 && <ToneBadge tone="neutral" label="Neutral" />}
                    {reason}
                  </div>
                </TableCell>
                <TableCell className="tabular-nums">{weight}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
