import * as BunPath from "@effect/platform-bun/BunPath";
import { SqliteClient } from "@effect/sql-sqlite-bun";
import * as SqliteDrizzle from "drizzle-orm/effect-sqlite-bun";
import { Context, Effect, Layer } from "effect";
import { DBConfig } from "./config";
import { relations } from "./relations";

const SqliteClientLayer = DBConfig.pipe(
  Effect.map(({ url }) => SqliteClient.layer({ filename: url })),
  Layer.unwrap,
);

const makeDb = SqliteDrizzle.makeWithDefaults({ relations });

export class DB extends Context.Service<DB, Effect.Success<typeof makeDb>>()(
  "app/DB",
) {
  static readonly layer = Layer.effect(this, makeDb).pipe(
    Layer.provide(SqliteClientLayer),
    Layer.provide(BunPath.layer),
  );
}
