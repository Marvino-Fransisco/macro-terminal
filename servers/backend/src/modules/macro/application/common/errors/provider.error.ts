import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const ProviderError = {
  notConfigured: defineError(
    "Unavailable",
    "Macro.Provider.NotConfigured",
    "The data provider is not configured.",
  ),
  missingApiKey: defineError(
    "Unavailable",
    "Macro.Provider.MissingApiKey",
    "The data provider has no API key.",
  ),
  invalidRequest: defineError(
    "Validation",
    "Macro.Provider.InvalidRequest",
    "The request to the data provider is not valid.",
  ),
  invalidSeriesId: defineError(
    "Validation",
    "Macro.Provider.InvalidSeriesId",
    "The provider series id is not valid.",
  ),
  missingMetadata: defineError(
    "Unavailable",
    "Macro.Provider.MissingMetadata",
    "The provider returned no metadata for the series.",
  ),
  incompletePagination: defineError(
    "Unavailable",
    "Macro.Provider.IncompletePagination",
    "The provider pagination stopped before the reported count.",
  ),
  requestRefused: defineError(
    "Unavailable",
    "Macro.Provider.RequestRefused",
    "The provider refused the request.",
  ),
  invalidPeriod: defineError(
    "Unavailable",
    "Macro.Provider.InvalidPeriod",
    "The provider returned a period of the wrong frequency.",
  ),
  releasesNotSupported: defineError(
    "Unavailable",
    "Macro.Provider.ReleasesNotSupported",
    "The data provider has no release calendar.",
  ),
};
