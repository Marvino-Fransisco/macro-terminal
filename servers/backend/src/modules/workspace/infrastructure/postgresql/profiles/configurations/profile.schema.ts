import { jsonb, varchar } from "drizzle-orm/pg-core";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import type { AlertRule } from "../../../../domain/profiles/value-objects/alert-rule";
import type { DashboardPin } from "../../../../domain/profiles/value-objects/dashboard-pin";
import { MAX_OWNER_ID_LENGTH } from "../../../../domain/shared/constants/limits";
import { workspaceSchema } from "../../configurations/workspace.schema";

export const profilesTable = workspaceSchema.table("profiles", {
  ...entity,
  ownerId: varchar({ length: MAX_OWNER_ID_LENGTH }).unique().notNull(),
  watchlist: jsonb().$type<readonly string[]>().notNull(),
  pins: jsonb().$type<readonly DashboardPin[]>().notNull(),
  alerts: jsonb().$type<readonly AlertRule[]>().notNull(),
  hiddenSources: jsonb().$type<readonly string[]>().notNull(),
  followedKeywords: jsonb().$type<readonly string[]>().notNull(),
  mutedKeywords: jsonb().$type<readonly string[]>().notNull(),
});
