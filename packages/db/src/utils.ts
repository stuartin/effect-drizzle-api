import { Effect } from "effect";
import { DBError, DBNotFoundError } from "./errors";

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
