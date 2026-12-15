import { SqliteClient } from "@effect/sql-sqlite-node";
import * as SqliteDrizzle from "drizzle-orm/effect-sqlite-node";
import { Config, Context, type Effect, Layer } from "effect";
import { DBConfig } from "./config";
import { relations } from "./relations";

const SqliteClientLayer = SqliteClient.layerConfig(
  DBConfig.pipe(
    Config.map(({ url }) => ({
      filename: url,
    })),
  ),
);

const makeDb = SqliteDrizzle.makeWithDefaults({ relations });

export class DB extends Context.Service<DB, Effect.Success<typeof makeDb>>()(
  "app/DB",
) {
  static readonly layer = Layer.effect(this, makeDb).pipe(
    Layer.provide(SqliteClientLayer),
  );
}
