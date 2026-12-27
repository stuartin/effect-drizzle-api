import type { Todo, TodoInsert, TodoUpdate } from "@repo/domain/todos";
import { Effect } from "effect";
import { Atom, Reactivity } from "effect-atom-svelte";
import { ApiClient } from "#lib/api.ts";
import { toastOnError } from "#lib/errors.ts";

export const todosAtomKeys = { todos: [] };
export const todoAtomKeys = (id: Todo["id"]) => ({ todos: [id] });

export const getTodosAtom = Atom.family((id: Todo["id"]) =>
  ApiClient.query("todos", "get", {
    params: { id },
    reactivityKeys: todoAtomKeys(id),
  }),
);

export const listTodosAtom = ApiClient.query("todos", "list", {
  reactivityKeys: todosAtomKeys,
});

export const createTodosAtom = ApiClient.runtime.fn(
  Effect.fnUntraced(function* (payload: TodoInsert) {
    const client = yield* ApiClient;
    return yield* client.todos
      .create({ payload })
      .pipe(
        Reactivity.mutation(todosAtomKeys),
        toastOnError("Couldn't add the todo"),
      );
  }),
);

export const updateTodosAtom = Atom.family((id: Todo["id"]) =>
  ApiClient.runtime.fn(
    Effect.fnUntraced(function* (payload: TodoUpdate) {
      const client = yield* ApiClient;
      return yield* client.todos
        .update({ params: { id }, payload })
        .pipe(
          Reactivity.mutation(todoAtomKeys(id)),
          toastOnError("Couldn't update the todo"),
        );
    }),
  ),
);

export const deleteTodosAtom = Atom.family((id: Todo["id"]) =>
  ApiClient.runtime.fn(
    Effect.fnUntraced(function* () {
      const client = yield* ApiClient;
      return yield* client.todos
        .delete({ params: { id } })
        .pipe(
          Reactivity.mutation(todoAtomKeys(id)),
          toastOnError("Couldn't delete the todo"),
        );
    }),
  ),
);
