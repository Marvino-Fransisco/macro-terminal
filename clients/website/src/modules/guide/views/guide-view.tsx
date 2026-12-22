import { Card } from "bokman-ui/card";
import { Table } from "bokman-ui/table";
import { TableBody } from "bokman-ui/table-body";
import { TableCell } from "bokman-ui/table-cell";
import { TableHead } from "bokman-ui/table-head";
import { TableRow } from "bokman-ui/table-row";
import Link from "next/link";
import { metricPath } from "@/modules/macro";
import { MISTAKES, NUMBERS, SCORES } from "../lib/guide";

const STEPS = [
  { href: "/today", text: "Open Today. It shows the four scores, what changed and what is coming." },
  { href: "/calendar", text: "Check the calendar for big releases, and avoid opening new trades just before them." },
  { href: "/stocks/sectors", text: "See which type of economy we are in and which sectors usually did well in it." },
  { href: "/watchlist", text: "Look at your own stocks: price, next results day and insider trades." },
  { href: "/journal", text: "Write down the trade and the reason before you place it." },
];

export function GuideView() {
  return (
    <div className="flex flex-col gap-10">
      <div>
        <h1>Guide</h1>
        <p className="text-muted-foreground">
          A baseline for using macro data when you invest in or trade stocks. Short, and in plain words.
        </p>
      </div>
      <section className="flex flex-col gap-3">
        <h2>The idea in three lines</h2>
        <ul className="flex list-disc flex-col gap-1 ps-5">
          <li>
            The economy sets the weather: growth and low inflation help stocks, falling growth and high rates hurt.
          </li>
          <li>The Fed sets the price of money: it reacts to inflation and jobs, and markets react to the Fed.</li>
          <li>Prices move on surprises: what matters is the number against what people expected.</li>
        </ul>
      </section>
      <section className="flex flex-col gap-3">
        <h2>A daily routine</h2>
        <ol className="flex list-decimal flex-col gap-1 ps-5">
          {STEPS.map(({ href, text }) => (
            <li key={href}>
              <Link href={href} className="underline-offset-4 hover:underline">
                {text}
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="flex flex-col gap-3">
        <h2>The four scores</h2>
        <ul className="grid gap-3 md:grid-cols-2">
          {SCORES.map(({ name, href, reads, use }) => (
            <li key={href}>
              <Card className="flex h-full flex-col gap-2">
                <Link href={href} className="font-medium underline underline-offset-4">
                  {name}
                </Link>
                <p>{reads}</p>
                <p className="text-muted-foreground">{use}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>
      <section className="flex flex-col gap-3">
        <h2>How to read the main numbers</h2>
        <Table aria-label="How to read the main numbers">
          <thead>
            <TableRow>
              <TableHead>Number</TableHead>
              <TableHead>What it tells you</TableHead>
              <TableHead>What it usually means for stocks</TableHead>
            </TableRow>
          </thead>
          <TableBody>
            {NUMBERS.map(({ name, code, means, stocks }) => (
              <TableRow key={code}>
                <TableCell className="whitespace-nowrap">
                  <Link href={metricPath(code)} className="font-medium underline-offset-4 hover:underline">
                    {name}
                  </Link>
                </TableCell>
                <TableCell className="min-w-64">{means}</TableCell>
                <TableCell className="min-w-64">{stocks}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <Link href="/macro/indicators" className="text-sm underline underline-offset-4">
          See all indicators with a short meaning for each
        </Link>
      </section>
      <section className="flex flex-col gap-3">
        <h2>Common mistakes</h2>
        <ul className="flex list-disc flex-col gap-1 ps-5">
          {MISTAKES.map((mistake) => (
            <li key={mistake}>{mistake}</li>
          ))}
        </ul>
      </section>
      <p className="text-xs text-muted-foreground">
        These are rules of thumb for learning. They describe what has usually happened, not what will happen, and they
        are not financial advice.
      </p>
    </div>
  );
}
