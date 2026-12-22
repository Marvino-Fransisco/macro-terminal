import { RESULTS_FORM, RESULTS_ITEM } from "../constants/filing-forms";

export const isResultsReport = (form: string, items: readonly string[]): boolean =>
  form === RESULTS_FORM && items.includes(RESULTS_ITEM);
