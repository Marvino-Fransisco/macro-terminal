import { Card } from "bokman-ui/card";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { Gauge, Tone } from "../api/types";
import { formatSigned, formatValue } from "../lib/format";
import { ToneBadge } from "./tone-badge";

type Side = { label: string; tone: Tone };
type GaugeCardProps = { label: string; gauge: Gauge; up: Side; down: Side };

const SCORE = { unit: "", decimals: 0 };

export function GaugeCard({ label, gauge: { score, band, parts }, up, down }: GaugeCardProps) {
  return (
    <Card className="flex flex-col gap-4">
      {score !== null && band ? (
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-3">
            <h2>{band.label}</h2>
            <ToneBadge tone={band.tone} label={`Score ${formatSigned(score, SCORE)}, from -100 to +100`} />
          </div>
          <p>{band.meaning}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-1">
          <h2>Not enough data for a score</h2>
          <p className="text-muted-foreground">
            Most of these numbers come from FRED, which needs a free API key. The parts that have data are shown below.
          </p>
        </div>
      )}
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
              <TableCell className="whitespace-nowrap tabular-nums">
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
    </Card>
  );
}
