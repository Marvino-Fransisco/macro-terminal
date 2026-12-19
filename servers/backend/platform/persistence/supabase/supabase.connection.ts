import { ENV } from "../../configuration/configurations/env.options";
import { PING_SQL } from "./sql/ping";
import { type EmptyRelations } from "drizzle-orm";
import { type PgAsyncTransaction } from "drizzle-orm/pg-core";
import { drizzle, type PostgresJsQueryResultHKT } from "drizzle-orm/postgres-js";
import postgres from "postgres";

export async function createSupabaseConnectionAsync() {
  const client = postgres(ENV.DATABASE_URL, { prepare: false });
  const db = drizzle({ client });

  await db.execute(PING_SQL);

  return db;
}

export type Database = Awaited<ReturnType<typeof createSupabaseConnectionAsync>>;
export type Transaction = PgAsyncTransaction<PostgresJsQueryResultHKT, EmptyRelations>;
export type DatabaseContext = Database | Transaction;
