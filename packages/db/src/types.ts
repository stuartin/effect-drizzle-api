import type { EffectDrizzleQueryError } from "drizzle-orm/effect-core";
import type { Effect } from "effect";
import type { DBError, DBNotFoundError } from "./errors";

export type Repository<Select, Insert, Update> = {
  readonly get: (
    id: number,
  ) => Effect.Effect<Select, DBNotFoundError | EffectDrizzleQueryError>;
  readonly list: () => Effect.Effect<
    ReadonlyArray<Select>,
    EffectDrizzleQueryError
  >;
  readonly create: (
    insert: Insert,
  ) => Effect.Effect<Select, EffectDrizzleQueryError | DBError>;
  readonly update: (
    id: number,
    input: Update,
  ) => Effect.Effect<
    Select,
    DBNotFoundError | EffectDrizzleQueryError | DBError
  >;
  readonly delete: (
    id: number,
  ) => Effect.Effect<void, DBNotFoundError | EffectDrizzleQueryError>;
};
