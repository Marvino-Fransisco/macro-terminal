import { DeskSnapshot } from "@/components/shared/desk-snapshot";
import { getTerminal } from "../api/get-terminal";
import { OutlookCard } from "../components/outlook-card";
import { SignalCard } from "../components/signal-card";

export async function SignalsView() {
  const { signals, outlooks, outlooksReviewedOn, attributions } = await getTerminal();

  return (
    <div className="flex flex-col gap-10 py-8">
      <section className="flex flex-col gap-4">
        <h1>Signals right now</h1>
        <DeskSnapshot
          items={[
            { label: "Favorable", value: signals.filter(({ current }) => current?.tone === "good").length },
            { label: "Neutral", value: signals.filter(({ current }) => current?.tone === "neutral").length },
            { label: "Adverse", value: signals.filter(({ current }) => current?.tone === "bad").length },
            { label: "Unrated", value: signals.filter(({ current }) => !current).length },
          ]}
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {signals.map((signal) => (
            <SignalCard key={signal.reading.code} signal={signal} />
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-4">
        <div>
          <h2>Where each indicator may go next</h2>
          <p className="text-sm text-muted-foreground">
            The leans and ranges were written on {outlooksReviewedOn}. &quot;Now&quot; marks the range the latest value
            is in.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {outlooks.map((outlook) => (
            <OutlookCard key={outlook.reading.code} outlook={outlook} />
          ))}
        </div>
      </section>
      <footer className="text-xs text-muted-foreground">
        {attributions.map(({ provider, notice }) => (
          <p key={provider}>{notice}</p>
        ))}
        <p>Rules of thumb for learning, not financial advice.</p>
      </footer>
    </div>
  );
}
