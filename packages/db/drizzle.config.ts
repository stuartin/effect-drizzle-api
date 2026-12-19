import { defineConfig } from "drizzle-kit";
import { Effect } from "effect";
import { DBConfig } from "./src/config";

const { url } = Effect.runSync(DBConfig);

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/schema/index.ts",
  out: "./drizzle",
  dbCredentials: { url },
});
