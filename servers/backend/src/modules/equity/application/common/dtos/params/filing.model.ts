export type FilingModel = {
  readonly form: string;
  readonly filedOn: string;
  readonly reportedOn: string;
  readonly accession: string;
  readonly folder: string;
  readonly document: string;
  readonly items: readonly string[];
};
