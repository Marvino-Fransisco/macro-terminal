import { Badge } from "bokman-ui/badge";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { Position } from "../api/types";
import { formatCount, formatMoney, formatMove, formatShare } from "../lib/format";

const CHANGES = {
  new: { label: "New", variant: "success" },
  added: { label: "Added", variant: "success" },
  trimmed: { label: "Trimmed", variant: "destructive" },
  unchanged: { label: "No change", variant: "neutral" },
} as const;

type HoldingsTableProps = { positions: Position[] };

export function HoldingsTable({ positions }: HoldingsTableProps) {
  return (
    <Table aria-label="Fund holdings">
      <thead>
        <TableRow>
          <TableHead>Company</TableHead>
          <TableHead>Value</TableHead>
          <TableHead>Share of the fund</TableHead>
          <TableHead>Shares</TableHead>
          <TableHead>Against the quarter before</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {positions.map(({ issuer, cusip, value, weight, shares, change, sharesChange }) => (
          <TableRow key={cusip}>
            <TableCell className="font-medium">{issuer}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatMoney(value)}</TableCell>
            <TableCell className="tabular-nums">{formatShare(weight)}</TableCell>
            <TableCell className="tabular-nums">{formatCount(shares)}</TableCell>
            <TableCell className="whitespace-nowrap">
              <Badge variant={CHANGES[change].variant}>
                {CHANGES[change].label}
                {sharesChange !== null && sharesChange !== 0 && ` ${formatMove(sharesChange)}`}
              </Badge>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
