"use client";

import { Button } from "bokman-ui/button";

type ErrorPageProps = { reset: () => void };

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="mx-auto flex max-w-6xl flex-col items-start gap-3 px-4 py-16">
      <h1>The data could not be loaded</h1>
      <p>Start the API with &quot;bun run local&quot; in servers/backend, and seed it the first time.</p>
      <Button size="xl" onClick={reset}>
        Try again
      </Button>
    </main>
  );
}
