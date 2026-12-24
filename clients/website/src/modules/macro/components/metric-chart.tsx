"use client";

import { ChartBrush, type ChartBrushRange } from "bokman-ui/chart-brush";
import { LineChart, type LineChartBand, type LineChartSeries } from "bokman-ui/line-chart";
import { useState } from "react";
import { formatValue } from "../lib/format";

type MetricChartProps = {
  label: string;
  unit: string;
  decimals: number;
  series: LineChartSeries[];
  bands: LineChartBand[];
};

export function MetricChart({ label, unit, decimals, series, bands }: MetricChartProps) {
  const [range, setRange] = useState<ChartBrushRange>();
  const points = series[0]?.points ?? [];

  return (
    <div className="flex min-w-0 flex-col gap-3">
      <LineChart
        range={range}
        label={label}
        series={series}
        bands={bands}
        stepped={unit === "regime"}
        formatValue={(value) => formatValue(value, { unit, decimals })}
      />
      {points.length > 2 && (
        <ChartBrush label={`${label} date range`} points={points} range={range} onRangeChange={setRange} />
      )}
    </div>
  );
}
