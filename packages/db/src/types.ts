import type { DBError, DBQueryError, NotFoundError } from "@repo/domain/errors";
import type { EntityId } from "@repo/domain/shared";
import type { Effect } from "effect";

export type Repository<Select, Insert, Update> = {
  readonly get: (
    id: EntityId,
  ) => Effect.Effect<Select, NotFoundError | DBQueryError>;
  readonly list: () => Effect.Effect<ReadonlyArray<Select>, DBQueryError>;
  readonly create: (
    insert: Insert,
  ) => Effect.Effect<Select, DBQueryError | DBError>;
  readonly update: (
    id: EntityId,
    input: Update,
  ) => Effect.Effect<Select, NotFoundError | DBQueryError | DBError>;
  readonly delete: (
    id: EntityId,
  ) => Effect.Effect<void, NotFoundError | DBQueryError>;
};
