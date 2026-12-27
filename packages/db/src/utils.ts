import { NotFoundError, QueryError, ServerError } from "@repo/domain/errors";
import type { EntityId } from "@repo/domain/shared";
import type { EffectDrizzleQueryError } from "drizzle-orm/effect-core";
import { Effect } from "effect";

export const itemOrServerError = <A, E, R>(
  effect: Effect.Effect<ReadonlyArray<A>, E, R>,
): Effect.Effect<A, E | ServerError, R> =>
  effect.pipe(
    Effect.flatMap((rows) =>
      rows[0]
        ? Effect.succeed(rows[0])
        : Effect.fail(new ServerError({ message: "Failed to create item" })),
    ),
  );

export const itemOrNotFoundError = <A, E, R>(
  id: EntityId,
  effect: Effect.Effect<ReadonlyArray<A>, E, R>,
): Effect.Effect<A, E | NotFoundError, R> =>
  effect.pipe(
    Effect.flatMap((rows) =>
      rows[0]
        ? Effect.succeed(rows[0])
        : Effect.fail(new NotFoundError({ id })),
    ),
  );

export const toQueryError = <A, E, R>(
  effect: Effect.Effect<A, E | EffectDrizzleQueryError, R>,
) =>
  effect.pipe(
    Effect.catchTag("EffectDrizzleQueryError", (error) =>
      Effect.logError("Database query failed", error).pipe(
        Effect.andThen(
          Effect.fail(new QueryError({ message: "Database query failed" })),
        ),
      ),
    ),
  );
