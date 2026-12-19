"use client";

import { LineChart, type LineChartBand, type LineChartSeries } from "bokman-ui/line-chart";
import { formatValue } from "../lib/format";

type MetricChartProps = {
  label: string;
  unit: string;
  decimals: number;
  series: LineChartSeries[];
  bands: LineChartBand[];
};

export function MetricChart({ label, unit, decimals, series, bands }: MetricChartProps) {
  return (
    <LineChart
      label={label}
      series={series}
      bands={bands}
      stepped={unit === "regime"}
      formatValue={(value) => formatValue(value, { unit, decimals })}
    />
  );
}
