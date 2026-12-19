import * as BunPath from "@effect/platform-bun/BunPath";
import { SqliteClient } from "@effect/sql-sqlite-bun";
import * as SqliteDrizzle from "drizzle-orm/effect-sqlite-bun";
import { Context, Effect, Layer } from "effect";
import { DBConfig } from "./config";
import { relations } from "./schema/relations";

const SqliteClientLayer = DBConfig.pipe(
  Effect.map(({ url }) => SqliteClient.layer({ filename: url })),
  Layer.unwrap,
);
export class DBService extends Context.Service<DBService>()(
  "@repo/db/DBService",
  {
    make: SqliteDrizzle.makeWithDefaults({ relations }),
  },
) {
  static readonly layer = Layer.effect(this, this.make).pipe(
    Layer.provide(SqliteClientLayer),
    Layer.provide(BunPath.layer),
  );
}
