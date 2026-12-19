import type { Outlook, OutlookBranch } from "../../../../domain/shared/value-objects/outlook";
import type { ReadingResponse } from "./reading.response";

export type OutlookResponse = Omit<Outlook, "code"> & {
  reading: ReadingResponse;
  current: OutlookBranch["kind"] | null;
};
