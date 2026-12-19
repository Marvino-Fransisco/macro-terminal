export type CrossCountryValue = {
  readonly country: string;
  readonly value: number;
  readonly rank: number;
  readonly zscore: number | null;
  readonly differenceVsUs: number | null;
};

export type CrossCountryResult = {
  readonly periodDate: string;
  readonly countries: readonly CrossCountryValue[];
};
