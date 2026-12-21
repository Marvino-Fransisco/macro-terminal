"use client";

import { Card } from "bokman-ui/card";
import { LineChart } from "bokman-ui/line-chart";

function monthly(values: number[]) {
  return values.map((value, index) => ({
    date: new Date(Date.UTC(2022, index, 1)).toISOString().slice(0, 10),
    value,
  }));
}

const series = [
  {
    name: "Headline",
    points: monthly([
      7.5, 7.9, 8.5, 8.3, 8.6, 9.1, 8.5, 8.3, 8.2, 7.7, 7.1, 6.5, 6.4, 6, 5, 4.9, 4, 3, 3.2, 3.7, 3.7, 3.2, 3.1, 3.4,
      3.1, 3.2, 3.5, 3.4, 3.3, 3, 2.9, 2.5, 2.4, 2.6, 2.7, 2.9,
    ]),
  },
  {
    name: "Core",
    points: monthly([
      6, 6.4, 6.5, 6.2, 6, 5.9, 5.9, 6.3, 6.6, 6.3, 6, 5.7, 5.6, 5.5, 5.6, 5.5, 5.3, 4.8, 4.7, 4.3, 4.1, 4, 4, 3.9, 3.9,
      3.8, 3.8, 3.6, 3.4, 3.3, 3.2, 3.2, 3.3, 3.3, 3.3, 3.2,
    ]),
  },
];

export function InflationPreview() {
  return (
    <Card className="min-w-0 p-0 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b bg-light px-5 py-3 font-mono text-xs uppercase tracking-wider">
        <span>Historical example</span>
        <span>2022 – 2024</span>
      </div>
      <div className="p-4 sm:p-6">
        <h2 className="mb-1 text-xl tracking-tight">U.S. consumer prices</h2>
        <p className="mb-5 text-muted-foreground">Year-over-year change in CPI</p>
        <LineChart
          label="Headline and core U.S. inflation, 2022 to 2024"
          series={series}
          formatValue={(value) => value.toFixed(1) + "%"}
        />
      </div>
      <p className="border-t px-5 py-3 text-xs text-muted-foreground">
        Source:{" "}
        <a className="underline underline-offset-2" href="https://www.bls.gov/cpi/">
          U.S. Bureau of Labor Statistics
        </a>
        . Core excludes food and energy.
      </p>
    </Card>
  );
}
