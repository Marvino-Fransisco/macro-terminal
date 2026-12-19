import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./platform/persistence/migrations",
  schema: [
    "./modules/*/infrastructure/postgresql/**/*.schema.ts",
    "./modules/*/infrastructure/postgresql/enumerations/*.enum.ts",
  ],
  dialect: "postgresql",
  migrations: {
    table: "migration-histories",
    schema: "public",
  },
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
