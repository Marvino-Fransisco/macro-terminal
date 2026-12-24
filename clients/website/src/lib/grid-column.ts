import type { DataGridColumn } from "bokman-ui/data-grid";

export function numberColumn(key: string, label: string, format: (value: number) => string): DataGridColumn {
  return {
    key,
    label,
    align: "end",
    render: (row) => {
      const value = row[key];

      return typeof value === "number" ? format(value) : "–";
    },
  };
}
