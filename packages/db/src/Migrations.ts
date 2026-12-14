import { BunFileSystem, BunPath } from "@effect/platform-bun";
import { SqliteMigrator } from "@effect/sql-sqlite-bun";
import { type Config, Effect, Layer } from "effect";
import { SqliteLayer } from "./Database";
import { makeMigrationsDirectoryConfig } from "./RuntimePaths";

const targetPath = "packages/db";

export const MigrationsDirectoryConfig: Config.Config<string> =
  makeMigrationsDirectoryConfig(
    new URL(import.meta.url),
    `${targetPath}/src/migrations`,
    Layer.mergeAll(BunFileSystem.layer, BunPath.layer),
  );

export const MigrationsLayer = Layer.effectDiscard(
  Effect.gen(function* () {
    const directory = yield* MigrationsDirectoryConfig;
    return yield* SqliteMigrator.run({
      loader: SqliteMigrator.fromFileSystem(directory),
    });
  }),
).pipe(Layer.provide([BunFileSystem.layer, BunPath.layer]));

export const MigratedDatabaseLayer = MigrationsLayer.pipe(
  Layer.provide(SqliteLayer),
  Layer.orDie,
);

export const DatabaseLayer = Layer.mergeAll(SqliteLayer, MigratedDatabaseLayer);
