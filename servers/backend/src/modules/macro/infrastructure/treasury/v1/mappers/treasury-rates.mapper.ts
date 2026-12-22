import { parseProviderNumber } from "@/platform/fetching/provider-http-client";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { ProviderError } from "../../../../application/common/errors/provider.error";
import { createPoint, type Point } from "../../../../domain/shared/value-objects/point";
import { DATE_COLUMN } from "../../constants/treasury";

const toCells = (line: string): string[] =>
  line.split(",").map((cell) => cell.replaceAll('"', "").trim());

export function toTreasuryPoints(csv: string, column: string): Point[] {
  const [header = "", ...lines] = csv.trim().split(/\r?\n/);
  const columns = toCells(header);
  const dateIndex = columns.indexOf(DATE_COLUMN);
  const valueIndex = columns.indexOf(column);

  if (dateIndex < 0 || valueIndex < 0) {
    throw new ErrorException(ProviderError.requestRefused).with({ column });
  }

  return lines.flatMap((line) => {
    const cells = toCells(line);
    const [, month, day, year] = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(cells[dateIndex] ?? "") ?? [];
    const value = parseProviderNumber(cells[valueIndex]);

    return year && value !== undefined ? [createPoint(`${year}-${month}-${day}`, value)] : [];
  });
}
