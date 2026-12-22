import { ARCHIVE_PATH, CIK_LENGTH } from "../../constants/sec";

export const toCikFile = (cik: number): string =>
  `CIK${String(cik).padStart(CIK_LENGTH, "0")}.json`;

export const toArchivePath = (cik: number, folder: string): string =>
  `${ARCHIVE_PATH}/${cik}/${folder}`;
