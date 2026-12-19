import { Database } from "bun:sqlite";
import * as BunPath from "@effect/platform-bun/BunPath";
import { drizzle } from "drizzle-orm/bun-sqlite";
import { Effect } from "effect";
import { DBConfig } from "./config";
import { relations } from "./schema/relations";

/**
 * Plain (non-Effect) Drizzle client over `bun:sqlite`, for libraries such as
 * Better Auth. Kept out of `database.ts` so browser code that reaches the
 * repositories never imports `bun:sqlite`.
 */
export const bunDB = drizzle({
  client: new Database(
    Effect.runSync(
      DBConfig.pipe(
        Effect.map(({ url }) => url),
        Effect.provide(BunPath.layer),
      ),
    ),
  ),
  relations,
});
