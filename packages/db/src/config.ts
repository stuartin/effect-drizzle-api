import * as BunPath from "@effect/platform-bun/BunPath";
import { Config, Effect, Path } from "effect";

/**
 * Database settings. `DB_URL` sets the SQLite file path; a relative value resolves
 * from the process working directory. Without it, every consumer (the server,
 * drizzle-kit, the better-auth CLI) shares `data/data.db` at the repository root,
 * whichever directory the command runs from.
 */
export const DBConfig = Effect.gen(function* () {
  const path = yield* Path.Path;
  // This file is packages/db/src/config.ts, so the repository root is three levels up.
  const repoRoot = yield* path.fromFileUrl(
    new URL("../../../", import.meta.url),
  );

  return yield* Config.all({
    url: Config.String("DB_URL").pipe(
      Config.withDefault(path.join(repoRoot, "data", "data.db")),
    ),
  });
}).pipe(Effect.provide(BunPath.layer));
