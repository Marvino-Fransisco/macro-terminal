import { Badge } from "bokman-ui/badge";
import { TableCell } from "bokman-ui/table-cell";
import type { Auction } from "../api/types";

const DEMAND = {
  strong: { label: "Strong demand", variant: "success" },
  normal: { label: "Normal demand", variant: "neutral" },
  weak: { label: "Weak demand", variant: "warning" },
} as const;

const YIELD_DECIMALS = 3;

const fixed = (value: number | null, decimals: number, suffix = "") =>
  value === null ? "–" : `${value.toFixed(decimals)}${suffix}`;

type AuctionResultCellsProps = { auction: Auction };

export function AuctionResultCells({ auction }: AuctionResultCellsProps) {
  const demand = auction.demand ? DEMAND[auction.demand] : null;

  return (
    <>
      <TableCell className="whitespace-nowrap tabular-nums">{fixed(auction.yield, YIELD_DECIMALS, "%")}</TableCell>
      <TableCell className="whitespace-nowrap tabular-nums">
        {fixed(auction.bidToCover, 2)}
        {auction.usualBidToCover !== null && (
          <p className="text-xs text-muted-foreground">Usually {auction.usualBidToCover.toFixed(2)}</p>
        )}
      </TableCell>
      <TableCell>{demand ? <Badge variant={demand.variant}>{demand.label}</Badge> : "–"}</TableCell>
    </>
  );
}
