import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import type { CompanyPeriod } from "../api/types";

export type PeriodLine = { label: string; value: (period: CompanyPeriod) => string };

type PeriodTableProps = { label: string; periods: CompanyPeriod[]; lines: PeriodLine[] };

export function PeriodTable({ label, periods, lines }: PeriodTableProps) {
  return (
    <Table aria-label={label}>
      <thead>
        <TableRow>
          <TableHead>Period ending</TableHead>
          {periods.map(({ end }) => (
            <TableHead key={end} className="whitespace-nowrap">
              {end}
            </TableHead>
          ))}
        </TableRow>
      </thead>
      <TableBody>
        {lines.map(({ label: name, value }) => (
          <TableRow key={name}>
            <TableCell className="font-medium whitespace-nowrap">{name}</TableCell>
            {periods.map((period) => (
              <TableCell key={period.end} className="whitespace-nowrap tabular-nums">
                {value(period)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
