import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { RegimePlaybook } from "../api/types";
import { formatMove } from "../lib/format";

type RegimeTableProps = { playbook: RegimePlaybook };

export function RegimeTable({ playbook }: RegimeTableProps) {
  return (
    <Table aria-label={`Sectors in ${playbook.name}`}>
      <thead>
        <TableRow>
          <TableHead>Sector</TableHead>
          <TableHead>Against the market, per month</TableHead>
          <TableHead>Months it beat the market</TableHead>
        </TableRow>
      </thead>
      <TableBody>
        {playbook.sectors.map(({ code, name, examples, excess, beatShare }) => (
          <TableRow key={code}>
            <TableCell>
              <span className="font-medium">{name}</span>
              <p className="text-xs text-muted-foreground">{examples}</p>
            </TableCell>
            <TableCell className="tabular-nums">{formatMove(excess)}</TableCell>
            <TableCell className="tabular-nums">{beatShare}%</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
