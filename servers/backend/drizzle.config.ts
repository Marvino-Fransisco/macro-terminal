import "dotenv/config";
import { databaseSchema } from "./src/platform/configuration/configurations/database.options";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  out: "./src/platform/persistence/migrations",
  schema: [
    "./src/modules/*/infrastructure/postgresql/**/*.schema.ts",
    "./src/modules/*/infrastructure/postgresql/enumerations/*.enum.ts",
  ],
  dialect: "postgresql",
  migrations: {
    table: "migration-histories",
    schema: "public",
  },
  dbCredentials: {
    url: databaseSchema.parse(process.env).DATABASE_URL,
  },
});
