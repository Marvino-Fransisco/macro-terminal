import { Badge } from "bokman-ui/badge";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Earnings } from "../api/types";
import { companyPath, daysUntil } from "../lib/format";

const SOON_DAYS = 14;

function whenLabel(day: string | null): ReactNode {
  if (!day) {
    return "Unknown";
  }

  const days = daysUntil(day);

  if (days < 0) {
    return <Badge variant="warning">Due any day</Badge>;
  }

  return days <= SOON_DAYS ? <Badge variant="warning">In {days} days</Badge> : `In ${days} days`;
}

type EarningsTableProps = { rows: Earnings[]; actions?: (ticker: string) => ReactNode };

export function EarningsTable({ rows, actions }: EarningsTableProps) {
  return (
    <Table aria-label="Results days">
      <thead>
        <TableRow>
          <TableHead>Company</TableHead>
          <TableHead>Last results</TableHead>
          <TableHead>Next results, expected around</TableHead>
          <TableHead>When</TableHead>
          {actions && <TableHead aria-label="Actions" />}
        </TableRow>
      </thead>
      <TableBody>
        {rows.map(({ ticker, name, lastReported, estimatedNext }) => (
          <TableRow key={ticker}>
            <TableCell>
              <Link href={companyPath(ticker)} className="font-medium underline-offset-4 hover:underline">
                {ticker}
              </Link>
              <p className="text-xs text-muted-foreground">{name ?? "Not in the company list"}</p>
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{lastReported ?? "–"}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{estimatedNext ?? "–"}</TableCell>
            <TableCell className="whitespace-nowrap">{whenLabel(estimatedNext)}</TableCell>
            {actions && <TableCell>{actions(ticker)}</TableCell>}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
