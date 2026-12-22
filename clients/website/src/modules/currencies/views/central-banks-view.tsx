import { Badge } from "bokman-ui/badge";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import { getCurrencies } from "../api/get-currencies";
import { SourceNote } from "../components/source-note";
import { formatPoint, formatSigned } from "../lib/format";
import { findFactor } from "../lib/ranking";

const directionOf = (change: number | undefined) => {
  if (change === undefined) {
    return "Unknown";
  }

  if (change === 0) {
    return "On hold";
  }

  return change > 0 ? "Raising" : "Cutting";
};

export async function CentralBanksView() {
  const rows = (await getCurrencies())
    .flatMap((item) => {
      const rate = findFactor(item, "policy-rate");

      return rate?.latest
        ? [{ item, rate, change: findFactor(item, "rate-change"), real: findFactor(item, "real-rate") }]
        : [];
    })
    .toSorted((a, b) => (b.rate.latest?.value ?? 0) - (a.rate.latest?.value ?? 0));

  const directions = rows.map(({ change }) => directionOf(change?.latest?.value));

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Central banks</h1>
        <p className="text-muted-foreground">Over the last six months:</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {["Raising", "On hold", "Cutting"].map((direction) => (
          <li key={direction}>
            <Badge variant="neutral">
              {direction}: {directions.filter((item) => item === direction).length}
            </Badge>
          </li>
        ))}
      </ul>
      <Table aria-label="Central bank rates">
        <thead>
          <TableRow>
            <TableHead>Economy</TableHead>
            <TableHead>Rate</TableHead>
            <TableHead>6-month change</TableHead>
            <TableHead>Direction</TableHead>
            <TableHead>After inflation</TableHead>
            <TableHead>As of</TableHead>
          </TableRow>
        </thead>
        <TableBody>
          {rows.map(({ item, rate, change, real }, index) => (
            <TableRow key={item.iso3}>
              <TableCell className="font-medium">
                {item.currency} · {item.name}
              </TableCell>
              <TableCell className="tabular-nums">{formatPoint(rate.latest, rate)}</TableCell>
              <TableCell className="tabular-nums">
                {change?.latest ? formatSigned(change.latest.value, change) : "–"}
              </TableCell>
              <TableCell>{directions[index]}</TableCell>
              <TableCell className="tabular-nums">{real?.latest ? formatPoint(real.latest, real) : "–"}</TableCell>
              <TableCell className="whitespace-nowrap">{rate.latest?.periodDate}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <SourceNote />
    </div>
  );
}
