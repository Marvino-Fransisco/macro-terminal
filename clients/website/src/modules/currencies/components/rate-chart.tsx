"use client";

import { LineChart, type LineChartSeries } from "bokman-ui/line-chart";

type RateChartProps = { series: LineChartSeries[] };

export function RateChart({ series }: RateChartProps) {
  return (
    <LineChart
      label="Central bank rates over five years"
      series={series}
      formatValue={(value) => `${value.toFixed(2)}%`}
    />
  );
}
