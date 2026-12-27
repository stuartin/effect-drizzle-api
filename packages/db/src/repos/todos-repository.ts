import { NotFoundError } from "@repo/domain/errors";
import type { Todo, TodoInsert, TodoUpdate } from "@repo/domain/todos";
import { eq } from "drizzle-orm";
import { Context, Effect, Layer } from "effect";
import { DBService } from "../database";
import { todos } from "../schema";
import type { AuthenticatedRepository } from "../types";
import { itemOrNotFoundError, itemOrServerError, toQueryError } from "../utils";

export class TodosRepository extends Context.Service<
  TodosRepository,
  AuthenticatedRepository<Todo, TodoInsert, TodoUpdate>
>()("@repo/db/TodosRepository") {
  static readonly layer = Layer.effect(
    TodosRepository,
    Effect.gen(function* () {
      const db = yield* DBService;

      return TodosRepository.of({
        get: Effect.fn("TodosRepository.get")(function* (_session, id) {
          const item = yield* db.query.todos.findFirst({
            where: { id },
          });

          if (!item) {
            return yield* new NotFoundError({ id });
          }

          return item;
        }, toQueryError),

        list: Effect.fn("TodosRepository.list")(function* (_session) {
          const items = yield* db.query.todos.findMany();
          return items;
        }, toQueryError),

        create: Effect.fn("TodosRepository.create")(function* (_session, item) {
          const newItem = yield* db
            .insert(todos)
            .values(item)
            .returning()
            .pipe(itemOrServerError);

          return newItem;
        }, toQueryError),

        update: Effect.fn("TodosRepository.update")(function* (
          _session,
          id,
          item,
        ) {
          const newItem = yield* db
            .update(todos)
            .set(item)
            .where(eq(todos.id, id))
            .returning()
            .pipe((effect) => itemOrNotFoundError(id, effect));

          return newItem;
        }, toQueryError),

        delete: Effect.fn("TodosRepository.delete")(function* (_session, id) {
          yield* db
            .delete(todos)
            .where(eq(todos.id, id))
            .returning({ id: todos.id })
            .pipe((effect) => itemOrNotFoundError(id, effect));
        }, toQueryError),
      });
    }),
  );
}
