import { Badge } from "bokman-ui/badge";
import type { Tone } from "../api/types";

const VARIANTS = { good: "success", neutral: "neutral", bad: "destructive" } as const;

type ToneBadgeProps = { tone: Tone; label: string };

export function ToneBadge({ tone, label }: ToneBadgeProps) {
  return <Badge variant={VARIANTS[tone]}>{label}</Badge>;
}
