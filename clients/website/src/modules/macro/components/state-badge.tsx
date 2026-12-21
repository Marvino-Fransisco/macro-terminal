import { Badge } from "bokman-ui/badge";
import type { BranchState } from "../api/types";

const STATES = {
  met: { variant: "success", label: "Happening now" },
  unmet: { variant: "neutral", label: "Not now" },
  judgement: { variant: "warning", label: "Your call" },
  "no-data": { variant: "neutral", label: "No data yet" },
} as const;

type StateBadgeProps = { state: BranchState };

export function StateBadge({ state }: StateBadgeProps) {
  const { variant, label } = STATES[state];

  return (
    <Badge variant={variant} className="shrink-0">
      {label}
    </Badge>
  );
}
