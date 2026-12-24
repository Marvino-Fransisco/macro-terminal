import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { MacroJobs } from "../public/macro-jobs";
import {
  COOLDOWN_MS,
  FAILURE_THRESHOLD,
  SUMMARY_INTERVAL_MS,
  TRANSIENT_FAILURE,
} from "./constants/ingestion";

type Provider = Parameters<MacroJobs["claimDueSeriesAsync"]>[1];

function createState(provider: Provider) {
  const state = {
    busy: false,
    retryAt: 0,
    consecutive: 0,
    succeeded: 0,
    failed: 0,
    rows: 0,
    error: "",
    reportAt: 0,
    fail(error: unknown, now: number) {
      state.failed++;
      state.error = error instanceof Error ? error.message : String(error);
      state.consecutive = TRANSIENT_FAILURE.test(state.error) ? state.consecutive + 1 : 0;

      if (state.consecutive >= FAILURE_THRESHOLD) {
        state.retryAt = now + COOLDOWN_MS;

        console.warn("macro provider paused", {
          provider,
          retryAt: state.retryAt,
          error: state.error,
        });
      }
    },
    report(now: number) {
      if ((state.succeeded || state.failed) && (now >= state.reportAt || state.retryAt > now)) {
        const { succeeded, failed, rows, error } = state;

        console.info("macro ingestion summary", { provider, succeeded, failed, rows, error });
        state.succeeded = state.failed = state.rows = 0;
        state.error = "";
        state.reportAt = now + SUMMARY_INTERVAL_MS;
      }
    },
  };

  return state;
}

export function createIngestWorker(
  jobs: Pick<MacroJobs, "claimDueSeriesAsync" | "ingestSeriesAsync">,
  clock: Clock,
) {
  const states = new Map<Provider, ReturnType<typeof createState>>();

  return async (provider: Provider) => {
    const state = states.get(provider) ?? createState(provider);

    if (state.busy || state.retryAt > clock.now().getTime()) {
      return 0;
    }

    states.set(provider, state);
    state.busy = true;

    try {
      const [due] = await jobs.claimDueSeriesAsync(1, provider);

      if (!due) {
        return 0;
      }

      try {
        const result = await jobs.ingestSeriesAsync({ seriesId: due.seriesId });

        state.succeeded++;
        state.rows += result.rowsInserted;
        state.consecutive = 0;
        state.retryAt = 0;
      } catch (error) {
        state.fail(error, clock.now().getTime());
      }

      return 1;
    } finally {
      state.busy = false;

      const now = clock.now().getTime();

      state.report(now);
    }
  };
}
