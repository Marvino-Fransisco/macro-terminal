import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import { formatChange } from "@/modules/prices";
import type { PriceMove } from "../api/types";

type PriceMoveTableProps = { label: string; heading: string; rates: PriceMove[] };

export function PriceMoveTable({ label, heading, rates }: PriceMoveTableProps) {
  return (
    <Table aria-label={label}>
      <thead>
        <TableRow>
          <TableHead>{heading}</TableHead>
          <TableHead>Last</TableHead>
          <TableHead>Day</TableHead>
          <TableHead>1 month</TableHead>
          <TableHead>3 months</TableHead>
          <TableHead>1 year</TableHead>
          <TableHead>Against 200-day average</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {rates.map((rate) => (
          <TableRow key={rate.code}>
            <TableCell>
              <span className="font-medium">{rate.name}</span>
              <p className="text-xs text-muted-foreground">{rate.periodDate ?? "No data"}</p>
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">
              {rate.value === null
                ? "–"
                : rate.value.toLocaleString("en-US", {
                    minimumFractionDigits: rate.decimals,
                    maximumFractionDigits: rate.decimals,
                  })}
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(rate.dayChange)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(rate.monthChange)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(rate.quarterChange)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(rate.yearChange)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(rate.againstAverage)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
