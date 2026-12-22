import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import { formatReturn, type TradeStats } from "../lib/journal";

type StatsTableProps = { label: string; heading: string; stats: TradeStats[] };

export function StatsTable({ label, heading, stats }: StatsTableProps) {
  return (
    <Table aria-label={label}>
      <thead>
        <TableRow>
          <TableHead>{heading}</TableHead>
          <TableHead>Closed trades</TableHead>
          <TableHead>Winners</TableHead>
          <TableHead>Average result</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {stats.map(({ label: name, count, winShare, average }) => (
          <TableRow key={name}>
            <TableCell className="font-medium">{name}</TableCell>
            <TableCell className="tabular-nums">{count}</TableCell>
            <TableCell className="tabular-nums">{winShare}%</TableCell>
            <TableCell className="tabular-nums">{formatReturn(average)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
