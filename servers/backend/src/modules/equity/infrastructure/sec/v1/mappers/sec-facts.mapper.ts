import type { Fact } from "../../../../domain/shared/value-objects/fact";
import { VALUE_UNITS } from "../../constants/sec";
import { secConceptResponseSchema } from "../dtos/response/sec-concept.response";

export function toFacts(
  concepts: Readonly<Record<string, unknown>>,
  tags: readonly string[],
): Fact[] {
  return tags.flatMap((tag) => {
    const concept = secConceptResponseSchema.safeParse(concepts[tag]);

    if (!concept.success) {
      return [];
    }

    return VALUE_UNITS.flatMap((unit) => concept.data.units[unit] ?? []).map(
      ({ start, end, val, filed }) => ({ tag, start: start ?? null, end, value: val, filed }),
    );
  });
}
