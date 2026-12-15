import * as BunPath from "@effect/platform-bun/BunPath";
import { defineConfig } from "drizzle-kit";
import { Effect } from "effect";
import { DBConfig } from "./src/config";

const { url } = Effect.runSync(DBConfig.pipe(Effect.provide(BunPath.layer)));

export default defineConfig({
  dialect: "sqlite",
  schema: "./src/schema.ts",
  out: "./drizzle",
  dbCredentials: { url },
});
