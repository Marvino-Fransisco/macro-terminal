"use client";

import { Button } from "bokman-ui/button";

type ErrorPageProps = { reset: () => void };

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="flex flex-col items-start gap-3 py-8">
      <h1>The data could not be loaded</h1>
      <p>
        Start the API with &quot;bun run local&quot; in servers/backend, and run &quot;bun run macro seed-all&quot; the
        first time. If you are signed in, check that SUPABASE_URL in the API matches this site.
      </p>
      <Button size="xl" onClick={reset}>
        Try again
      </Button>
    </div>
  );
}
