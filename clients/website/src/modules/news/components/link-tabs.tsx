import { cn } from "bokman-ui/util";
import Link from "next/link";

type LinkTabsProps = { label: string; items: { name: string; href: string }[]; current: string };

export function LinkTabs({ label, items, current }: LinkTabsProps) {
  return (
    <nav className="flex flex-wrap gap-1" aria-label={label}>
      {items.map(({ name, href }) => (
        <Link
          key={name}
          href={href}
          aria-current={name === current ? "true" : undefined}
          className={cn("px-3 py-1.5 text-sm font-medium hover:bg-accent", name === current && "bg-light")}
        >
          {name}
        </Link>
      ))}
    </nav>
  );
}
