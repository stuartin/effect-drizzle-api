import type {
  DBError,
  DBNotFoundError,
  DBQueryError,
} from "@repo/domain/errors";
import type { DBID } from "@repo/domain/shared";
import type { Effect } from "effect";

export type Repository<Select, Insert, Update> = {
  readonly get: (
    id: DBID,
  ) => Effect.Effect<Select, DBNotFoundError | DBQueryError>;
  readonly list: () => Effect.Effect<ReadonlyArray<Select>, DBQueryError>;
  readonly create: (
    insert: Insert,
  ) => Effect.Effect<Select, DBQueryError | DBError>;
  readonly update: (
    id: DBID,
    input: Update,
  ) => Effect.Effect<Select, DBNotFoundError | DBQueryError | DBError>;
  readonly delete: (
    id: DBID,
  ) => Effect.Effect<void, DBNotFoundError | DBQueryError>;
};
