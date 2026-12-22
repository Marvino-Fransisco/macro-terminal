import { Badge } from "bokman-ui/badge";
import { Button } from "bokman-ui/button";
import { Input } from "bokman-ui/input";
import { TableCell } from "bokman-ui/table-cell";
import { TableRow } from "bokman-ui/table-row";
import { closeTrade, deleteTrade } from "../api/actions";
import { formatPrice, type Price } from "@/modules/prices";
import type { Trade } from "../api/types";
import { formatReturn, openReturn } from "../lib/journal";
import { ActionButton } from "./action-button";

type TradeRowProps = { trade: Trade; back: string; today: string; price?: Price | undefined };

export function TradeRow({ trade, back, today, price }: TradeRowProps) {
  const { id, symbol, side, quantity, entryPrice, enteredOn, exitPrice, exitedOn, note, conditions, returnPercent } =
    trade;

  const last = price?.price ?? null;
  const running = returnPercent === null ? openReturn(trade, last) : null;

  return (
    <TableRow>
      <TableCell className="whitespace-nowrap">
        <strong className="font-semibold">{symbol}</strong>
        <p className="text-xs text-muted-foreground">
          {side === "long" ? "Long" : "Short"} {quantity}
        </p>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">
        {entryPrice}
        <p className="text-xs text-muted-foreground">{enteredOn}</p>
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">
        {exitPrice === null ? (
          <form action={closeTrade} className="flex items-center gap-2">
            <Input type="hidden" name="back" value={back} readOnly />
            <Input type="hidden" name="id" value={id} readOnly />
            <Input
              name="exitPrice"
              type="number"
              step="any"
              min="0"
              aria-label={`Exit price for ${symbol}`}
              placeholder="Exit price"
              className="w-28"
              required
            />
            <Input name="exitedOn" type="date" aria-label={`Exit day for ${symbol}`} defaultValue={today} required />
            <Button type="submit" variant="outline" size="lg">
              Close
            </Button>
          </form>
        ) : (
          <>
            {exitPrice}
            <p className="text-xs text-muted-foreground">{exitedOn}</p>
          </>
        )}
      </TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">
        {returnPercent === null ? (
          <>
            <Badge>{running === null ? "Open" : `Open ${formatReturn(running)}`}</Badge>
            {price && last !== null && (
              <p className="text-xs text-muted-foreground">
                {formatPrice(last)} on {price.day}
              </p>
            )}
          </>
        ) : (
          <Badge variant={returnPercent > 0 ? "success" : "destructive"}>{formatReturn(returnPercent)}</Badge>
        )}
      </TableCell>
      <TableCell className="text-sm">
        {conditions ? (
          <ul>
            <li>Fed: {conditions.policyLabel ?? "no data"}</li>
            <li>Stock weather: {conditions.weatherLabel ?? "no data"}</li>
            <li>Economy: {conditions.regime ?? "no data"}</li>
          </ul>
        ) : (
          "Not recorded"
        )}
      </TableCell>
      <TableCell className="max-w-64 break-words">{note}</TableCell>
      <TableCell>
        <ActionButton action={deleteTrade} fields={{ id, back }} label="Delete" variant="ghost" />
      </TableCell>
    </TableRow>
  );
}
