import type { Branch } from "../api/types";
import { formatRange, formatReading } from "../lib/format";
import { StateBadge } from "./state-badge";

type ThesisBranchProps = { name: string; text: string; branch: Branch };

export function ThesisBranch({ name, text, branch }: ThesisBranchProps) {
  return (
    <div className="flex items-start justify-between gap-4 text-sm">
      <div className="flex flex-col gap-1">
        <p>
          <strong className="font-semibold">{name}.</strong> {text}
        </p>
        {branch.conditions.map(({ reading, ...range }) => (
          <p key={reading.code} className="text-muted-foreground">
            {reading.name}: needs {formatRange(range, reading)}, now {formatReading(reading)}
          </p>
        ))}
      </div>
      <StateBadge state={branch.state} />
    </div>
  );
}
