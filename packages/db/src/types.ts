import type { EffectDrizzleQueryError } from "drizzle-orm/effect-core";
import { type Effect, Schema } from "effect";
import type { DBError, DBNotFoundError } from "./errors";

export const DBID = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1));
export type DBID = typeof DBID.Type;

export type Repository<Select, Insert, Update> = {
  readonly get: (
    id: DBID,
  ) => Effect.Effect<Select, DBNotFoundError | EffectDrizzleQueryError>;
  readonly list: () => Effect.Effect<
    ReadonlyArray<Select>,
    EffectDrizzleQueryError
  >;
  readonly create: (
    insert: Insert,
  ) => Effect.Effect<Select, EffectDrizzleQueryError | DBError>;
  readonly update: (
    id: DBID,
    input: Update,
  ) => Effect.Effect<
    Select,
    DBNotFoundError | EffectDrizzleQueryError | DBError
  >;
  readonly delete: (id: DBID) => Effect.Effect<void, EffectDrizzleQueryError>;
};
