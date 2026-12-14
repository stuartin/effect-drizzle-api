import { DBConfig } from "@repo/domain/AppConfig";
import { defineConfig } from "drizzle-kit";
import { Config, Effect } from "effect";

const dbUrl = Effect.runSync(DBConfig.pipe(Config.map(({ url }) => url)));

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/schema.ts",
  out: "./drizzle",
  dbCredentials: {
    url: dbUrl,
  },
});
