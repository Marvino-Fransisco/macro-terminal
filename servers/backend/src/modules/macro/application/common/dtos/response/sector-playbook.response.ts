import type { Point } from "../../../../domain/shared/value-objects/point";
import type { RegimePlaybookResponse } from "./regime-playbook.response";

export type SectorPlaybookResponse = {
  readonly current: Point | null;
  readonly from: string | null;
  readonly to: string | null;
  readonly regimes: readonly RegimePlaybookResponse[];
};
