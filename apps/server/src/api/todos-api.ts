import { AuthSessionService } from "@repo/auth/middleware";
import { TodosRepository } from "@repo/db/repos";
import { Api } from "@repo/domain/api";
import { Effect, Layer } from "effect";
import { HttpApiBuilder } from "effect/http-api";

export const TodosHandlers = HttpApiBuilder.group(Api, "todos", (handlers) =>
  Effect.gen(function* () {
    const todos = yield* TodosRepository;

    return handlers
      .handle(
        "get",
        Effect.fn("todos.get")(function* ({ params }) {
          const session = yield* AuthSessionService;
          return yield* todos.get(session, params.id);
        }),
      )
      .handle(
        "list",
        Effect.fn("todos.list")(function* () {
          const session = yield* AuthSessionService;
          return yield* todos.list(session);
        }),
      )
      .handle(
        "create",
        Effect.fn("todos.create")(function* ({ payload }) {
          const session = yield* AuthSessionService;
          return yield* todos.create(session, payload);
        }),
      )
      .handle(
        "update",
        Effect.fn("todos.update")(function* ({ params, payload }) {
          const session = yield* AuthSessionService;
          return yield* todos.update(session, params.id, payload);
        }),
      )
      .handle(
        "delete",
        Effect.fn("todos.delete")(function* ({ params }) {
          const session = yield* AuthSessionService;
          return yield* todos.delete(session, params.id).pipe(Effect.asVoid);
        }),
      );
  }),
);

export const TodosLayer = Layer.provideMerge(
  TodosHandlers,
  TodosRepository.layer,
);
