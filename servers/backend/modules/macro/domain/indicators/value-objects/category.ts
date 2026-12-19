import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { IndicatorError } from "../errors/indicator.error";
import { CATEGORIES } from "../constants/category";

export type Category = typeof CATEGORIES[number];

export function createCategory(value: string): Category {
  if (!CATEGORIES.includes(value as Category)) {
    throw new ErrorException(IndicatorError.invalidCategory).with({ value });
  }
  return value as Category;
}
