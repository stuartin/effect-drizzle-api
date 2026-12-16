import { TodoRepository } from "@repo/db/TodoRepository";
import { Api } from "@repo/domain/Api";
import { Effect, Layer } from "effect";
import { HttpApiBuilder } from "effect/http-api";

export const TodosHandlers = HttpApiBuilder.group(Api, "todos", (handlers) =>
  Effect.gen(function* () {
    const todos = yield* TodoRepository;

    return handlers
      .handle("get", ({ params }) => todos.get(params.id))
      .handle("list", () => todos.list())
      .handle("create", ({ payload }) => todos.create(payload))
      .handle("update", ({ params, payload }) =>
        todos.update(params.id, payload),
      )
      .handle("delete", ({ params }) =>
        todos.delete(params.id).pipe(Effect.asVoid),
      );
  }),
);

export const TodosLayer = Layer.provideMerge(
  TodosHandlers,
  TodoRepository.layer,
);
