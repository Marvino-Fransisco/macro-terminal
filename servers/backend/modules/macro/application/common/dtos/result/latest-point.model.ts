import type { Point } from "../../../../domain/shared/value-objects/point";

export type LatestPointModel = Point & { readonly code: string };
