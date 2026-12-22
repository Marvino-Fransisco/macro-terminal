import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import Link from "next/link";
import { againstAverage, formatChange, formatPrice, type Price } from "@/modules/prices";
import { companyPath } from "../lib/format";

type PriceTableProps = { prices: Price[] };

export function PriceTable({ prices }: PriceTableProps) {
  return (
    <Table aria-label="Watchlist prices">
      <thead>
        <TableRow>
          <TableHead>Ticker</TableHead>
          <TableHead>Last close</TableHead>
          <TableHead>Day</TableHead>
          <TableHead>1 month</TableHead>
          <TableHead>3 months</TableHead>
          <TableHead>1 year</TableHead>
          <TableHead>Against 200-day average</TableHead>
          <TableHead>Below 1-year high</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {prices.map((item) => (
          <TableRow key={item.ticker}>
            <TableCell>
              <Link href={companyPath(item.ticker)} className="font-medium underline-offset-4 hover:underline">
                {item.ticker}
              </Link>
              <p className="text-xs text-muted-foreground">{item.day ?? "No price"}</p>
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatPrice(item.price)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(item.changePercent)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(item.monthReturn)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(item.quarterReturn)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(item.yearReturn)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">
              {formatChange(againstAverage(item.price, item.longAverage))}
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">
              {item.belowHighPercent === null ? "–" : `${item.belowHighPercent.toFixed(1)}%`}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
