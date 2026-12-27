import type { AuthSession } from "@repo/auth/server";
import type {
  NotFoundError,
  QueryError,
  ServerError,
} from "@repo/domain/errors";
import type { EntityId } from "@repo/domain/shared";
import type { Effect } from "effect";

export type AuthenticatedRepository<Select, Insert, Update> = {
  readonly get: (
    session: AuthSession,
    id: EntityId,
  ) => Effect.Effect<Select, NotFoundError | QueryError>;
  readonly list: (
    session: AuthSession,
  ) => Effect.Effect<ReadonlyArray<Select>, QueryError>;
  readonly create: (
    session: AuthSession,
    insert: Insert,
  ) => Effect.Effect<Select, QueryError | ServerError>;
  readonly update: (
    session: AuthSession,
    id: EntityId,
    input: Update,
  ) => Effect.Effect<Select, NotFoundError | QueryError | ServerError>;
  readonly delete: (
    session: AuthSession,
    id: EntityId,
  ) => Effect.Effect<void, NotFoundError | QueryError>;
};
