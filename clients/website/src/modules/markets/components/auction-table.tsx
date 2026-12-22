import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { Auction } from "../api/types";
import { AuctionResultCells } from "./auction-result-cells";

const BILLION = 1_000_000_000;
const RESULT_HEADS = ["Yield", "Bids per dollar sold", "Demand"];

type AuctionTableProps = { label: string; auctions: Auction[]; hasResults: boolean };

export function AuctionTable({ label, auctions, hasResults }: AuctionTableProps) {
  return (
    <Table aria-label={label}>
      <thead>
        <TableRow>
          <TableHead>Auction day</TableHead>
          <TableHead>Security</TableHead>
          <TableHead>Amount</TableHead>
          {hasResults && RESULT_HEADS.map((head) => <TableHead key={head}>{head}</TableHead>)}
        </TableRow>
      </thead>
      <TableBody>
        {auctions.map((auction) => (
          <TableRow key={`${auction.auctionDate}-${auction.kind}-${auction.term}`}>
            <TableCell className="whitespace-nowrap tabular-nums">{auction.auctionDate}</TableCell>
            <TableCell>
              <span className="font-medium">
                {auction.term} {auction.kind.toLowerCase()}
              </span>
              <p className="text-xs text-muted-foreground">
                {auction.isReopening ? "More of an existing issue" : "New issue"}
              </p>
            </TableCell>
            <TableCell className="whitespace-nowrap tabular-nums">
              {auction.amount === null ? "Not announced yet" : `$${(auction.amount / BILLION).toFixed(0)} bn`}
            </TableCell>
            {hasResults && <AuctionResultCells auction={auction} />}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
