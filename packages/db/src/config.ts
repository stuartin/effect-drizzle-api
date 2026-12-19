import * as BunPath from "@effect/platform-bun/BunPath";
import { Config, Effect, Path } from "effect";

export const DBConfig = Effect.gen(function* () {
  const path = yield* Path.Path;
  // Resolved from this file, not the cwd, so the server, drizzle-kit and the better-auth CLI share one database.
  const repoRoot = yield* path.fromFileUrl(
    new URL("../../../", import.meta.url),
  );

  return yield* Config.all({
    url: Config.String("DB_URL").pipe(
      Config.withDefault(path.join(repoRoot, "data", "data.db")),
    ),
  });
}).pipe(Effect.provide(BunPath.layer));
