import * as BunPath from "@effect/platform-bun/BunPath";
import { Config, Effect, Path } from "effect";

/**
 * Database settings. `DB_URL` overrides the SQLite file path; a relative value
 * resolves from the process working directory. Without it, every consumer
 * (the API, drizzle-kit) shares `packages/db/data.db`.
 */
export const DBConfig = Effect.gen(function* () {
  const path = yield* Path.Path;
  const defaultUrl = yield* path.fromFileUrl(
    new URL("../data.db", import.meta.url),
  );

  return yield* Config.all({
    url: Config.String("DB_URL").pipe(Config.withDefault(defaultUrl)),
  });
}).pipe(Effect.provide(BunPath.layer));
