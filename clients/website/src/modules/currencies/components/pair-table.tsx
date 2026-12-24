import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import { Rows3 } from "lucide-react";
import type { CurrencyPair } from "../api/types";
import { formatPeriod, formatPoint } from "../lib/format";

type PairTableProps = { pair: CurrencyPair };

export function PairTable({ pair: { base, quote, rows } }: PairTableProps) {
  const winners = { base: base.name, quote: quote.name, even: "Even", unknown: "–" };
  const ordered = rows.toSorted((a, b) => Number(Boolean(b.base && b.quote)) - Number(Boolean(a.base && a.quote)));

  return (
    <section className="min-w-0 border bg-base">
      <h2 className="flex items-center gap-2 border-b px-4 py-3 text-sm font-semibold">
        <Rows3 size={16} className="text-success" /> Factor matrix
        <span className="ml-auto font-mono text-[11px] font-normal text-muted">LATEST READINGS</span>
      </h2>
      <Table aria-label={`${base.name} against ${quote.name}`}>
        <thead className="bg-light font-mono text-xs uppercase">
          <TableRow>
            <TableHead>Measure</TableHead>
            <TableHead>Weight</TableHead>
            <TableHead className="text-success">{base.iso3}</TableHead>
            <TableHead className="text-confirmation">{quote.iso3}</TableHead>
            <TableHead>Edge</TableHead>
          </TableRow>
        </thead>
        <TableBody>
          {ordered.map((row) => (
            <TableRow key={row.key}>
              <TableCell className="min-w-44">
                <details>
                  <summary className="cursor-pointer text-xs font-medium">{row.name}</summary>
                  <p className="mt-1 max-w-xs text-xs text-muted">{row.reason}</p>
                </details>
              </TableCell>
              <TableCell className="font-mono text-xs text-muted">
                {row.weight ? `${row.weight}%` : "Context"}
              </TableCell>
              {[row.base, row.quote].map((point, index) => (
                <TableCell key={index === 0 ? "base" : "quote"} className="font-mono text-xs tabular-nums">
                  {point ? formatPoint(point, row) : "—"}
                  <span className="ml-2 whitespace-nowrap text-[10px] text-muted">{formatPeriod(point, row.key)}</span>
                </TableCell>
              ))}
              <TableCell className="text-xs">
                <span className={row.edge === "base" ? "text-success" : "text-confirmation"}>{winners[row.edge]}</span>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
}
