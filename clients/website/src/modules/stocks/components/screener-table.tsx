import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import Link from "next/link";
import { againstAverage, formatChange, formatPrice } from "@/modules/prices";
import type { ScreenerRow } from "../api/types";
import { companyPath, formatMoney, formatMultiple, formatShare } from "../lib/format";

type ScreenerTableProps = { rows: ScreenerRow[] };

export function ScreenerTable({ rows }: ScreenerTableProps) {
  return (
    <Table aria-label="Companies that pass the screen">
      <thead>
        <TableRow>
          <TableHead>Company</TableHead>
          <TableHead>Revenue growth</TableHead>
          <TableHead>Net margin</TableHead>
          <TableHead>Return on equity</TableHead>
          <TableHead>Debt to equity</TableHead>
          <TableHead>Company value</TableHead>
          <TableHead>Price to earnings</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>1 year</TableHead>
          <TableHead>Against 200-day average</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {rows.map(({ ticker, yearEnd, revenueGrowth, netMargin, returnOnEquity, debtToEquity, valuation, price }) => (
          <TableRow key={ticker}>
            <TableCell>
              <Link href={companyPath(ticker)} className="font-medium underline-offset-4 hover:underline">
                {ticker}
              </Link>
              <p className="text-xs text-muted-foreground">{yearEnd ? `Year to ${yearEnd}` : "No figures"}</p>
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(revenueGrowth)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatShare(netMargin)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatShare(returnOnEquity)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatShare(debtToEquity)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatMoney(valuation.marketValue)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">
              {formatMultiple(valuation.priceToEarnings)}
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatPrice(price.price)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">{formatChange(price.yearReturn)}</TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">
              {formatChange(againstAverage(price.price, price.longAverage))}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
