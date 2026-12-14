import { SqliteClient } from "@effect/sql-sqlite-bun";
import { DBConfig } from "@repo/domain/AppConfig";
import * as SqliteDrizzle from "drizzle-orm/effect-sqlite-bun";
import { Config, Effect } from "effect";
import { relations } from "./relations";

const SqliteClientLayer = SqliteClient.layerConfig(
  DBConfig.pipe(
    Config.map(({ url }) => ({
      filename: url,
    })),
  ),
);

export const DB = SqliteDrizzle.makeWithDefaults({
  relations,
}).pipe(Effect.provide(SqliteClientLayer));
