import type { LatestPointModel } from "./latest-point.model";

export type PanelPointModel = LatestPointModel & { readonly countryIso3: string };
