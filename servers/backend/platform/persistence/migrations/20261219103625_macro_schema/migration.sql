CREATE SCHEMA "macro";
--> statement-breakpoint
ALTER TYPE "macro_category" SET SCHEMA "macro";--> statement-breakpoint
ALTER TYPE "macro_frequency" SET SCHEMA "macro";--> statement-breakpoint
ALTER TYPE "ingestion_status" SET SCHEMA "macro";--> statement-breakpoint
ALTER TYPE "macro_provider" SET SCHEMA "macro";--> statement-breakpoint
ALTER TYPE "macro_adjustment" SET SCHEMA "macro";--> statement-breakpoint
ALTER TABLE "feature_jobs" SET SCHEMA "macro";
--> statement-breakpoint
ALTER TABLE "ingestion_runs" SET SCHEMA "macro";
--> statement-breakpoint
ALTER TABLE "countries" SET SCHEMA "macro";
--> statement-breakpoint
ALTER TABLE "feature_observations" SET SCHEMA "macro";
--> statement-breakpoint
ALTER TABLE "indicators" SET SCHEMA "macro";
--> statement-breakpoint
ALTER TABLE "observations" SET SCHEMA "macro";
--> statement-breakpoint
ALTER TABLE "release_events" SET SCHEMA "macro";
--> statement-breakpoint
ALTER TABLE "series" SET SCHEMA "macro";
