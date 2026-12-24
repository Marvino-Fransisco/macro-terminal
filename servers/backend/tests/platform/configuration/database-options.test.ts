import { databaseSchema } from "@/platform/configuration/configurations/database.options";
import { expect, test } from "bun:test";

const urls = {
  LOCAL_DATABASE_URL: "postgresql://localhost:5432/macro-terminal",
  DATABASE_URL: "postgres://db.example.com/postgres",
};

test("local selects Docker without requiring Supabase credentials", () => {
  for (const input of [urls, { LOCAL_DATABASE_URL: urls.LOCAL_DATABASE_URL }]) {
    expect(databaseSchema.parse({ ...input, DATABASE_PROVIDER: "local" }).DATABASE_URL).toBe(
      urls.LOCAL_DATABASE_URL,
    );
  }
});

test("explicit Supabase and existing environments use DATABASE_URL", () => {
  for (const DATABASE_PROVIDER of ["supabase", undefined]) {
    expect(databaseSchema.parse({ ...urls, DATABASE_PROVIDER }).DATABASE_URL).toBe(
      urls.DATABASE_URL,
    );
  }
});

test("invalid selections fail instead of falling back to another database", () => {
  for (const input of [
    { ...urls, DATABASE_PROVIDER: "locla" },
    { DATABASE_PROVIDER: "local", DATABASE_URL: urls.DATABASE_URL },
    { ...urls, DATABASE_PROVIDER: "local", LOCAL_DATABASE_URL: "https://localhost" },
    { DATABASE_PROVIDER: "supabase", LOCAL_DATABASE_URL: urls.LOCAL_DATABASE_URL },
  ]) {
    expect(databaseSchema.safeParse(input).success).toBe(false);
  }
});
