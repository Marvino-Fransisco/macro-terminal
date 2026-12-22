CREATE SCHEMA "workspace";
--> statement-breakpoint
CREATE TABLE "workspace"."profiles" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	"owner_id" varchar(64) NOT NULL UNIQUE,
	"watchlist" jsonb NOT NULL,
	"pins" jsonb NOT NULL,
	"alerts" jsonb NOT NULL,
	"hidden_sources" jsonb NOT NULL,
	"followed_keywords" jsonb NOT NULL,
	"muted_keywords" jsonb NOT NULL
);
--> statement-breakpoint
CREATE TABLE "workspace"."trades" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	"deleted_at" timestamp,
	"owner_id" varchar(64) NOT NULL,
	"symbol" varchar(12) NOT NULL,
	"side" text NOT NULL,
	"quantity" double precision NOT NULL,
	"entry_price" double precision NOT NULL,
	"entered_on" date NOT NULL,
	"exit_price" double precision,
	"exited_on" date,
	"note" varchar(500),
	"conditions" jsonb,
	CONSTRAINT "ck_trades_side" CHECK ("side" in ('long', 'short')),
	CONSTRAINT "ck_trades_amounts" CHECK ("quantity" > 0 and "entry_price" > 0)
);
--> statement-breakpoint
CREATE INDEX "ix_trades_owner_id" ON "workspace"."trades" ("owner_id");