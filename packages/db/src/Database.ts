import { BunFileSystem, BunPath } from "@effect/platform-bun";
import { SqliteClient } from "@effect/sql-sqlite-bun";
import { Effect, FileSystem, Layer, Path, String } from "effect";
import { makeDatabaseConfig } from "./RuntimePaths";

export const DatabaseConfig = makeDatabaseConfig(
  new URL(import.meta.url),
  "packages/db",
  Layer.mergeAll(BunFileSystem.layer, BunPath.layer),
);

const ensureDatabaseDirectory = Effect.fnUntraced(function* (filename: string) {
  const fs = yield* FileSystem.FileSystem;
  const path = yield* Path.Path;
  const directory = path.dirname(filename);

  if (directory !== "." && directory !== "") {
    yield* fs.makeDirectory(directory, { recursive: true });
  }
});

export const SqliteLayer = Layer.unwrap(
  Effect.gen(function* () {
    const config = yield* DatabaseConfig;
    yield* ensureDatabaseDirectory(config.filename);

    return SqliteClient.layer({
      filename: config.filename,
      transformQueryNames: String.camelToSnake,
      transformResultNames: String.snakeToCamel,
    });
  }),
).pipe(Layer.provide([BunFileSystem.layer, BunPath.layer]));
