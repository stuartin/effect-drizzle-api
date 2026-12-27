import { Database } from "bun:sqlite";
import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { makeAuth } from "@repo/auth/server";
import { API_PREFIX } from "@repo/domain/api";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { Effect } from "effect";
import { DBConfig } from "./config";
import * as schema from "./schema";
import { relations } from "./schema/relations";

const { url } = Effect.runSync(DBConfig);

export const auth = makeAuth({
  database: drizzleAdapter(drizzle({ client: new Database(url), relations }), {
    usePlural: true,
    provider: "sqlite",
    schema,
  }),
  basePath: `${API_PREFIX}/auth`,
});
