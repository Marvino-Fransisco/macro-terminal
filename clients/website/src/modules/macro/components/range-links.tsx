import { cn } from "bokman-ui/util";
import Link from "next/link";
import { RANGES, type RangeKey } from "../lib/ranges";

type RangeLinksProps = { path: string; current: RangeKey };

export function RangeLinks({ path, current }: RangeLinksProps) {
  return (
    <nav className="flex gap-1" aria-label="Time range">
      {Object.entries(RANGES).map(([key, { label }]) => (
        <Link
          key={key}
          href={`${path}?range=${key}`}
          aria-current={key === current ? "true" : undefined}
          className={cn("rounded-lg px-3 py-1 text-sm font-medium hover:bg-accent", key === current && "bg-muted")}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
