import { Badge } from "bokman-ui/badge";
import type { Outlook } from "../api/types";

type BranchListProps = { outlook: Outlook };

export function BranchList({ outlook }: BranchListProps) {
  return (
    <ul className="flex flex-col gap-2 text-sm">
      {outlook.branches.map((branch) => (
        <li key={branch.kind} className="flex items-start justify-between gap-3">
          <span>
            <strong className="font-semibold capitalize">{branch.kind}:</strong> {branch.outcome}
          </span>
          {outlook.current === branch.kind && (
            <Badge variant="success" className="shrink-0">
              Now
            </Badge>
          )}
        </li>
      ))}
    </ul>
  );
}
