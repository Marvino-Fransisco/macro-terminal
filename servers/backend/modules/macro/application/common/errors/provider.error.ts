import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const ProviderError = {
  notConfigured: defineError("Unavailable", "Provider.NotConfigured", "The data provider is not configured."),
  missingApiKey: defineError("Unavailable", "Provider.MissingApiKey", "The data provider has no API key."),
  invalidRequest: defineError("Validation", "Provider.InvalidRequest", "The request to the data provider is not valid."),
  invalidSeriesId: defineError("Validation", "Provider.InvalidSeriesId", "The provider series id is not valid."),
  missingMetadata: defineError("Unavailable", "Provider.MissingMetadata", "The provider returned no metadata for the series."),
  incompletePagination: defineError("Unavailable", "Provider.IncompletePagination", "The provider pagination stopped before the reported count."),
  invalidPeriod: defineError("Unavailable", "Provider.InvalidPeriod", "The provider returned a period of the wrong frequency."),
  releasesNotSupported: defineError("Unavailable", "Provider.ReleasesNotSupported", "The data provider has no release calendar."),
};
