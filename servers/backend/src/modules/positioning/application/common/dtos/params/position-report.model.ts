export type PositionReportModel = {
  readonly marketCode: string;
  readonly date: string;
  readonly openInterest: number;
  readonly leveragedNet: number;
  readonly assetManagerNet: number;
};
