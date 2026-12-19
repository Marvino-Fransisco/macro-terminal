ALTER TABLE "macro_feature_jobs" RENAME TO "feature_jobs";--> statement-breakpoint
ALTER TABLE "observations" RENAME CONSTRAINT "observations_finite_value" TO "ck_observations_finite_value";--> statement-breakpoint
ALTER TABLE "series" RENAME CONSTRAINT "series_positive_priority" TO "ck_series_positive_priority";