import { formatValue } from "@/modules/macro";
import type { Alert, Reading } from "../api/types";

export type AlertState = {
  alert: Alert;
  index: number;
  reading: Reading | undefined;
  isTriggered: boolean;
  rule: string;
};

export function readAlerts(alerts: Alert[], readings: Reading[]): AlertState[] {
  return alerts.map((alert, index) => {
    const reading = readings.find(({ target }) => target === alert.target);
    const value = reading?.value ?? null;
    const format = reading ?? { unit: "", decimals: 2 };

    return {
      alert,
      index,
      reading,
      isTriggered:
        value !== null && (alert.direction === "above" ? value >= alert.threshold : value <= alert.threshold),
      rule: `${alert.direction === "above" ? "At or above" : "At or below"} ${formatValue(alert.threshold, format)}`,
    };
  });
}
