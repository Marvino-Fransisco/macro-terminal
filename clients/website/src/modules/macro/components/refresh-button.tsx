"use client";

import { Button } from "bokman-ui/button";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { refreshData } from "../api/refresh-data";

const POLL_MS = 5000;

type RefreshButtonProps = { waiting: number; isCalculating: boolean; total: number; lastPolledAt: string | null };

export function RefreshButton({ waiting, isCalculating, total, lastPolledAt }: RefreshButtonProps) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  const isBusy = waiting > 0 || isCalculating;

  useEffect(() => {
    if (!isBusy) {
      return;
    }

    const timer = setInterval(() => router.refresh(), POLL_MS);

    return () => clearInterval(timer);
  }, [isBusy, router]);

  const refresh = () => startTransition(async () => setMessage(await refreshData()));
  const updated = lastPolledAt ? `Updated ${lastPolledAt.slice(0, 16).replace("T", " ")} UTC` : "Not fetched yet";
  const progress = waiting > 0 ? `Waiting for ${waiting} of ${total} series` : "Calculating signals";
  const status = isBusy ? progress : message || updated;

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground" aria-live="polite">
        {status}
      </span>
      <Button size="xl" onClick={refresh} disabled={isPending || isBusy}>
        Fetch data
      </Button>
    </div>
  );
}
