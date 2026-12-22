import { Badge } from "bokman-ui/badge";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { InsiderTrades } from "../api/types";
import { formatCount, formatMoney } from "../lib/format";

const SHOWN = 25;

type InsiderSectionProps = { insiders: InsiderTrades | null };

export function InsiderSection({ insiders }: InsiderSectionProps) {
  if (!insiders) {
    return <p className="text-muted-foreground">The insider reports could not be read right now.</p>;
  }

  const { isAvailable, reports, summary, trades, url } = insiders;

  return (
    <div className="flex flex-col gap-3">
      {isAvailable ? (
        <>
          <p>
            In the latest reports, insiders bought on the market {summary.buys.count} times for{" "}
            {formatMoney(summary.buys.value)} and sold {summary.sells.count} times for{" "}
            {formatMoney(summary.sells.value)}. Sales are common because insiders are paid in shares. Buys with their
            own money are rarer and say more.
          </p>
          <Table aria-label="Insider trades">
            <thead>
              <TableRow>
                <TableHead>Day</TableHead>
                <TableHead>Insider</TableHead>
                <TableHead>What happened</TableHead>
                <TableHead>Shares</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Value</TableHead>
              </TableRow>
            </thead>
            <TableBody>
              {trades.slice(0, SHOWN).map((trade, index) => (
                <TableRow key={`${trade.tradedOn}-${trade.insider}-${index}`}>
                  <TableCell className="whitespace-nowrap tabular-nums">{trade.tradedOn}</TableCell>
                  <TableCell>
                    {trade.insider}
                    <p className="text-xs text-muted-foreground">{trade.role}</p>
                  </TableCell>
                  <TableCell>
                    {trade.isBuy && <Badge variant="success">{trade.kind}</Badge>}
                    {trade.isSell && <Badge variant="destructive">{trade.kind}</Badge>}
                    {!trade.isBuy && !trade.isSell && trade.kind}
                  </TableCell>
                  <TableCell className="tabular-nums">{formatCount(trade.shares)}</TableCell>
                  <TableCell className="tabular-nums">{formatMoney(trade.price)}</TableCell>
                  <TableCell className="tabular-nums">{formatMoney(trade.value)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </>
      ) : (
        <p>
          {reports} insider reports are on file. To read what is inside them here, the SEC asks for a contact in the
          request: set <code>SEC_USER_AGENT</code> in the backend, for example your app name and an email address.
        </p>
      )}
      <a href={url} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4">
        All insider reports at the SEC
      </a>
    </div>
  );
}
