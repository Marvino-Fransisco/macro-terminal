import { Badge } from "bokman-ui/badge";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import Link from "next/link";
import type { Currency } from "../api/types";
import { comparePath, formatNumber, formatSigned } from "../lib/format";
import { findFactor } from "../lib/ranking";
import { ScoreBar } from "./score-bar";

const COLUMNS = [
  { key: "policy-rate", label: "Rate" },
  { key: "real-rate", label: "Real rate" },
  { key: "rate-change", label: "6-month change" },
  { key: "inflation", label: "Inflation" },
  { key: "growth", label: "Growth" },
  { key: "current-account", label: "Current account" },
];

type StrengthTableProps = { currencies: Currency[] };

export function StrengthTable({ currencies }: StrengthTableProps) {
  return (
    <Table aria-label="Currency strength">
      <thead>
        <TableRow>
          <TableHead>Economy</TableHead>
          <TableHead>Strength</TableHead>
          {COLUMNS.map(({ key, label }) => (
            <TableHead key={key}>{label}</TableHead>
          ))}
        </TableRow>
      </thead>
      <TableBody>
        {currencies.map((item) => (
          <TableRow key={item.iso3}>
            <TableCell>
              <Link
                href={item.iso3 === "USA" ? comparePath("USA", "EMU") : comparePath(item.iso3, "USA")}
                className="font-medium underline-offset-4 hover:underline"
              >
                {item.currency} · {item.name}
              </Link>
              {item.peg && (
                <Badge variant="warning" className="ms-2">
                  Tied to {item.peg}
                </Badge>
              )}
            </TableCell>
            <TableCell>
              <ScoreBar name={item.name} score={item.score} />
            </TableCell>
            {COLUMNS.map(({ key }) => {
              const factor = findFactor(item, key);
              const show = key === "rate-change" ? formatSigned : formatNumber;

              return (
                <TableCell key={key} className="whitespace-nowrap tabular-nums">
                  {factor?.latest ? show(factor.latest.value, factor) : "–"}
                </TableCell>
              );
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
