import { DBError, DBNotFoundError, DBQueryError } from "@repo/domain/errors";
import type { EffectDrizzleQueryError } from "drizzle-orm/effect-core";
import { Effect } from "effect";

export const itemOrDBError = <A, E, R>(
  effect: Effect.Effect<ReadonlyArray<A>, E, R>,
): Effect.Effect<A, E | DBError, R> =>
  effect.pipe(
    Effect.flatMap((rows) =>
      rows[0]
        ? Effect.succeed(rows[0])
        : Effect.fail(new DBError({ message: "Failed to create item" })),
    ),
  );

export const itemOrNotFoundError = <A, E, R>(
  id: number,
  effect: Effect.Effect<ReadonlyArray<A>, E, R>,
): Effect.Effect<A, E | DBNotFoundError, R> =>
  effect.pipe(
    Effect.flatMap((rows) =>
      rows[0]
        ? Effect.succeed(rows[0])
        : Effect.fail(new DBNotFoundError({ id })),
    ),
  );

/**
 * Logs a failed Drizzle query, with its SQL, on the server and replaces it with a
 * `DBQueryError` that is safe to send to clients.
 */
export const toDBQueryError = <A, E, R>(
  effect: Effect.Effect<A, E | EffectDrizzleQueryError, R>,
) =>
  effect.pipe(
    Effect.catchTag("EffectDrizzleQueryError", (error) =>
      Effect.logError("Database query failed", error).pipe(
        Effect.andThen(
          Effect.fail(new DBQueryError({ message: "Database query failed" })),
        ),
      ),
    ),
  );
