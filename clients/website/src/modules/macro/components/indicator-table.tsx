import { Sparkline } from "bokman-ui/sparkline";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import Link from "next/link";
import type { IndicatorGroup, IndicatorReading } from "../api/types";
import { formatReading, formatSigned, formatValue, metricPath } from "../lib/format";
import { ToneBadge } from "./tone-badge";

const OPPOSITE = { good: "bad", bad: "good", neutral: "neutral" } as const;

function changeOf({ latest, previous, upIs, unit, decimals }: IndicatorReading) {
  if (!latest || !previous) {
    return undefined;
  }

  const change = latest.value - previous.value;
  const label = formatSigned(change, { unit: unit === "%" ? "pts" : unit, decimals });

  if (!/[1-9]/.test(label)) {
    return { tone: "neutral" as const, label: "No change" };
  }

  return { tone: change > 0 ? upIs : OPPOSITE[upIs], label };
}

type IndicatorTableProps = { group: IndicatorGroup };

export function IndicatorTable({ group }: IndicatorTableProps) {
  return (
    <Table aria-label={group.name}>
      <thead>
        <TableRow>
          <TableHead>Indicator</TableHead>
          <TableHead>Latest</TableHead>
          <TableHead>Change</TableHead>
          <TableHead>Previous</TableHead>
          <TableHead>Year ago</TableHead>
          <TableHead>2 years</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {group.indicators.map((indicator) => {
          const change = changeOf(indicator);

          return (
            <TableRow key={indicator.code}>
              <TableCell className="min-w-64">
                <Link href={metricPath(indicator.code)} className="font-medium underline-offset-4 hover:underline">
                  {indicator.name}
                </Link>
                <p className="text-xs text-muted-foreground">{indicator.meaning}</p>
              </TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">
                <strong className="font-semibold">{formatReading(indicator)}</strong>
                <p className="text-xs text-muted-foreground">{indicator.latest?.periodDate}</p>
              </TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">{change && <ToneBadge {...change} />}</TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">
                {indicator.previous ? formatValue(indicator.previous.value, indicator) : "–"}
              </TableCell>
              <TableCell className="whitespace-nowrap tabular-nums">
                {indicator.yearAgo ? formatValue(indicator.yearAgo.value, indicator) : "–"}
              </TableCell>
              <TableCell>
                {indicator.trend.length > 1 && (
                  <Sparkline label={indicator.name} data={indicator.trend.map(({ value }) => value)} />
                )}
              </TableCell>
            </TableRow>
          );
        })}
      </TableBody>
    </Table>
  );
}
