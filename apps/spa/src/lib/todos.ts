import type { InsertTodos, Todo, UpdateTodos } from "@repo/domain/todos";
import { Cause, Effect, Predicate } from "effect";
import { Atom, Reactivity } from "effect/reactivity";
import { ApiClient } from "./api";

/** Every mutation invalidates this key, so the list query re-runs after a write. */
const todosKeys = ["todos"];

export const todosAtom = ApiClient.query("todos", "list", {
  reactivityKeys: todosKeys,
});

export const createTodoAtom = ApiClient.runtime.fn(
  Effect.fnUntraced(function* (payload: InsertTodos) {
    const client = yield* ApiClient;
    return yield* client.todos
      .create({ payload })
      .pipe(Reactivity.mutation(todosKeys));
  }),
);

// One atom per todo: calls on a single `runtime.fn` atom interrupt each other, so a shared
// atom would cancel row A's request when row B is toggled.
export const updateTodoAtom = Atom.family((id: Todo["id"]) =>
  ApiClient.runtime.fn(
    Effect.fnUntraced(function* (payload: UpdateTodos) {
      const client = yield* ApiClient;
      return yield* client.todos
        .update({ params: { id }, payload })
        .pipe(Reactivity.mutation(todosKeys));
    }),
  ),
);

export const deleteTodoAtom = Atom.family((id: Todo["id"]) =>
  ApiClient.runtime.fn(
    Effect.fnUntraced(function* () {
      const client = yield* ApiClient;
      return yield* client.todos
        .delete({ params: { id } })
        .pipe(Reactivity.mutation(todosKeys));
    }),
  ),
);

/** A user-facing message for a failed call, or `undefined` when it was only interrupted. */
export const describeFailure = (
  cause: Cause.Cause<unknown>,
): string | undefined => {
  if (Cause.hasInterruptsOnly(cause)) return undefined;
  const error = Cause.squash(cause);
  if (Predicate.isTagged(error, "NotFoundError")) {
    return "This todo no longer exists.";
  }
  if (
    Predicate.hasProperty(error, "message") &&
    Predicate.isString(error.message) &&
    error.message.length > 0
  ) {
    return error.message;
  }
  return "Something went wrong. Please try again.";
};
