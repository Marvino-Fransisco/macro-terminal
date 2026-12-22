import { REGIME_NAMES } from "../../../domain/feature-observations/constants/regime-names";
import type { RegimeStudy } from "../../../domain/feature-observations/value-objects/sector-study";
import { SECTORS } from "../constants/sectors";
import type { RegimePlaybookResponse } from "../dtos/response/regime-playbook.response";

export function toRegimePlaybookResponse(study: RegimeStudy): RegimePlaybookResponse {
  return {
    ...study,
    name: REGIME_NAMES.find(({ regime }) => regime === study.regime)?.name ?? "",
    sectors: study.sectors.flatMap(({ sector, excess, beatShare }) => {
      const known = SECTORS.find(({ code }) => code === sector);

      return known ? [{ ...known, excess, beatShare }] : [];
    }),
  };
}
