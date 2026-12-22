"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { toSafePath } from "@/lib/safe-path";
import { apiSend } from "@/modules/backend";
import { changeProfile } from "./change-profile";
import { getConditions } from "./get-conditions";
import type { Pin } from "./types";

const BASE = "http://internal";

const read = (form: FormData, name: string) => String(form.get(name) ?? "").trim();

const list = (value: string) =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

async function run(form: FormData, work: () => Promise<unknown>) {
  const url = new URL(toSafePath(form.get("back"), "/dashboard"), BASE);

  url.searchParams.delete("error");

  try {
    await work();
  } catch (error) {
    url.searchParams.set("error", error instanceof Error ? error.message : "Something went wrong");
  }

  revalidatePath("/", "layout");
  redirect(`${url.pathname}${url.search}`);
}

export async function addTicker(form: FormData) {
  await run(form, () =>
    changeProfile((profile) => ({ ...profile, watchlist: [...profile.watchlist, ...list(read(form, "symbol"))] })),
  );
}

export async function removeTicker(form: FormData) {
  const symbol = read(form, "symbol");

  await run(form, () =>
    changeProfile((profile) => ({ ...profile, watchlist: profile.watchlist.filter((item) => item !== symbol) })),
  );
}

export async function togglePin(form: FormData) {
  const pin = { kind: read(form, "kind"), reference: read(form, "reference").toUpperCase() } as Pin;
  const reference = pin.kind === "chart" ? pin.reference : read(form, "reference");
  const isSame = (item: Pin) => item.kind === pin.kind && item.reference === reference;

  await run(form, () =>
    changeProfile((profile) => ({
      ...profile,
      pins: profile.pins.some(isSame)
        ? profile.pins.filter((item) => !isSame(item))
        : [...profile.pins, { kind: pin.kind, reference }],
    })),
  );
}

export async function addAlert(form: FormData) {
  const level = read(form, "threshold");

  await run(form, () =>
    changeProfile((profile) => ({
      ...profile,
      alerts: [
        ...profile.alerts,
        {
          target: read(form, "target"),
          direction: read(form, "direction") === "below" ? "below" : "above",
          threshold: level === "" ? Number.NaN : Number(level),
          note: read(form, "note") || null,
        },
      ],
    })),
  );
}

export async function removeAlert(form: FormData) {
  const index = Number(read(form, "index"));

  await run(form, () =>
    changeProfile((profile) => ({ ...profile, alerts: profile.alerts.filter((_, position) => position !== index) })),
  );
}

export async function saveNewsPreferences(form: FormData) {
  const shown = new Set(form.getAll("shown").map(String));

  await run(form, () =>
    changeProfile((profile) => ({
      ...profile,
      hiddenSources: form
        .getAll("source")
        .map(String)
        .filter((source) => !shown.has(source)),
      followedKeywords: list(read(form, "followed")),
      mutedKeywords: list(read(form, "muted")),
    })),
  );
}

export async function openTrade(form: FormData) {
  await run(form, async () =>
    apiSend("/workspace/trades", "POST", {
      symbol: read(form, "symbol"),
      side: read(form, "side"),
      quantity: Number(read(form, "quantity") || Number.NaN),
      entryPrice: Number(read(form, "entryPrice") || Number.NaN),
      enteredOn: read(form, "enteredOn"),
      note: read(form, "note") || null,
      conditions: await getConditions(),
    }),
  );
}

export async function closeTrade(form: FormData) {
  await run(form, () =>
    apiSend(`/workspace/trades/${encodeURIComponent(read(form, "id"))}/close`, "POST", {
      exitPrice: Number(read(form, "exitPrice") || Number.NaN),
      exitedOn: read(form, "exitedOn"),
    }),
  );
}

export async function deleteTrade(form: FormData) {
  await run(form, () => apiSend(`/workspace/trades/${encodeURIComponent(read(form, "id"))}`, "DELETE"));
}
