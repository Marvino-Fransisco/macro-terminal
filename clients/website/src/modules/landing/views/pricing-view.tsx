import { buttonVariants } from "bokman-ui/button";
import { Card } from "bokman-ui/card";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export function PricingView() {
  return (
    <main className="mx-auto grid max-w-5xl items-center gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-28">
      <div>
        <p className="mb-5 font-mono text-xs uppercase tracking-widest">Pricing</p>
        <h1 className="text-5xl font-semibold tracking-tighter sm:text-6xl">Explore the terminal for free.</h1>
        <p className="mt-5 max-w-sm text-lg leading-relaxed text-muted-foreground">
          Create a free account to use every page.
        </p>
        <Link href="/macro" className="mt-6 inline-flex items-center gap-2 font-medium hover:underline">
          Open terminal <ArrowRight size={17} aria-hidden="true" />
        </Link>
      </div>
      <Card className="border-t-4 border-t-info p-6 sm:p-9">
        <h2 className="text-xl">Free access</h2>
        <p className="mt-4 text-6xl font-semibold tracking-tight">$0</p>
        <ul className="my-7 space-y-4 border-t pt-6 text-sm">
          {[
            "U.S. economic signals and outlooks",
            "Currency strength and country comparisons",
            "Price charts, economic calendar and news",
            "Economic scenarios and supporting evidence",
          ].map((feature) => (
            <li key={feature} className="flex items-center gap-3">
              <Check aria-hidden="true" className="size-4 shrink-0 text-info" />
              {feature}
            </li>
          ))}
        </ul>
        <Link href="/signup" className={buttonVariants({ size: "xl", className: "h-12 w-full" })}>
          Join for free
        </Link>
      </Card>
    </main>
  );
}
