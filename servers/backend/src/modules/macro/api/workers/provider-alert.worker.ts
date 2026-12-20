import type { MacroJobs } from "../public/macro-jobs";

type ProviderAlert = { readonly provider: string; readonly failedSeriesIds: readonly string[] };

export function createProviderAlertWorker(
  jobs: Pick<MacroJobs, "listProviderFailuresAsync">,
  alert = (event: ProviderAlert) =>
    console.error("macro provider repeated ingestion failures", event),
) {
  let active = new Map<string, string>();

  return async () => {
    const failures = await jobs.listProviderFailuresAsync();
    const next = new Map<string, string>();

    for (const provider of new Set(failures.map((failure) => failure.provider))) {
      const failedSeriesIds = failures
        .filter((failure) => failure.provider === provider)
        .map((failure) => failure.seriesId)
        .sort();

      const signature = failedSeriesIds.join();

      if (active.get(provider) !== signature) {
        alert({ provider, failedSeriesIds });
      }

      next.set(provider, signature);
    }

    active = next;
  };
}
