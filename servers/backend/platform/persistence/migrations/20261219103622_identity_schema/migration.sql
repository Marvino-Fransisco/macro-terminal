CREATE SCHEMA "identity";
--> statement-breakpoint
ALTER TYPE "auth_provider" SET SCHEMA "identity";--> statement-breakpoint
ALTER TABLE "user_credentials" SET SCHEMA "identity";
--> statement-breakpoint
ALTER TABLE "user_identities" SET SCHEMA "identity";
--> statement-breakpoint
ALTER TABLE "users" SET SCHEMA "identity";
