"use server";

import { revalidatePath } from "next/cache";
import { request } from "./client";

type Refresh = { requested: number; skipped: number };

export async function refreshData(): Promise<string> {
  try {
    const { requested } = await request<Refresh>("/refresh", { method: "POST" });

    revalidatePath("/macro", "layout");

    return requested > 0 ? "" : "Everything was fetched within the last hour";
  } catch {
    return "The API did not answer";
  }
}
