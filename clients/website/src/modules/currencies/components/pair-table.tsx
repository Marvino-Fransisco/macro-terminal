import { Badge } from "bokman-ui/badge";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { CurrencyPair } from "../api/types";
import { formatPeriod, formatPoint } from "../lib/format";

type PairTableProps = { pair: CurrencyPair };

export function PairTable({ pair: { base, quote, rows } }: PairTableProps) {
  const winners = { base: base.name, quote: quote.name, even: "Even", unknown: "–" };

  return (
    <Table aria-label={`${base.name} against ${quote.name}`}>
      <thead>
        <TableRow>
          <TableHead>Measure</TableHead>
          <TableHead>{base.name}</TableHead>
          <TableHead>{quote.name}</TableHead>
          <TableHead>Better for its currency</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.key}>
            <TableCell>
              <span className="font-medium">{row.name}</span>
              <span className="block max-w-sm text-xs text-muted-foreground">
                {row.reason} {row.weight > 0 ? `Counts for ${row.weight}%.` : "Shown for context, not scored."}
              </span>
            </TableCell>
            {[row.base, row.quote].map((point, index) => (
              <TableCell key={index === 0 ? base.iso3 : `${quote.iso3}-quote`} className="tabular-nums">
                {formatPoint(point, row)}
                <span className="block text-xs text-muted-foreground">{formatPeriod(point, row.key)}</span>
              </TableCell>
            ))}
            <TableCell>
              {row.edge === "base" || row.edge === "quote" ? (
                <Badge variant={row.weight > 0 ? "success" : "neutral"}>{winners[row.edge]}</Badge>
              ) : (
                winners[row.edge]
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
