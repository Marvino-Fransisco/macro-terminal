import { buttonVariants } from "bokman-ui/button";
import { ArrowRight, ChartNoAxesCombined, GitFork, History } from "lucide-react";
import Link from "next/link";
import { InflationPreview } from "../components/inflation-preview";

export function HomeView() {
  return (
    <main>
      <section className="grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
        <div>
          <p className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest">
            <span className="h-0.5 w-9 bg-info" /> U.S. macroeconomics
          </p>
          <h1 className="max-w-xl text-5xl leading-none font-semibold tracking-tighter sm:text-7xl lg:text-[clamp(4rem,6vw,5.5rem)]">
            Read the economy <span className="text-info">in context.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            Track inflation, jobs and interest rates. Compare each release with its history and see what could change
            the outlook.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/macro" className={buttonVariants({ size: "xl", className: "h-12 gap-4 px-5" })}>
              Open terminal <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href="/macro/scenarios"
              className={buttonVariants({ variant: "outline", size: "xl", className: "h-12 px-5" })}
            >
              View scenarios
            </Link>
          </div>
        </div>
        <InflationPreview />
      </section>
      <section
        aria-label="Inside the terminal"
        className="grid divide-y border-y md:grid-cols-3 md:divide-x md:divide-y-0"
      >
        <div className="py-8 md:pr-8">
          <ChartNoAxesCombined aria-hidden="true" className="mb-5 text-info" />
          <h2 className="text-lg">Current signals</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            See which indicators are rising or falling and what each move means.
          </p>
        </div>
        <div className="py-8 md:px-8">
          <History aria-hidden="true" className="mb-5 text-info" />
          <h2 className="text-lg">Historical trends</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Choose a time range and inspect individual readings on the chart or in the table.
          </p>
        </div>
        <div className="py-8 md:pl-8">
          <GitFork aria-hidden="true" className="mb-5 text-info" />
          <h2 className="text-lg">Alternative scenarios</h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            Compare possible outcomes and the evidence that would support each one.
          </p>
        </div>
      </section>
    </main>
  );
}
