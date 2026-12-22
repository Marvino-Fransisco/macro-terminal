import type {
  TraderGroup,
  WeeklyPosition,
} from "../../../../domain/shared/value-objects/trader-group";

export type PositionResponse = {
  readonly currency: string;
  readonly name: string;
  readonly reportDate: string;
  readonly openInterest: number;
  readonly leveraged: TraderGroup;
  readonly assetManagers: TraderGroup;
  readonly history: readonly WeeklyPosition[];
};
