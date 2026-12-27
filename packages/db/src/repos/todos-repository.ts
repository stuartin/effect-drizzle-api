import { NotFoundError } from "@repo/domain/errors";
import type { Todo, TodoInsert, TodoUpdate } from "@repo/domain/todos";
import { and, eq } from "drizzle-orm";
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
        get: Effect.fn("TodosRepository.get")(function* (session, id) {
          const item = yield* db.query.todos.findFirst({
            where: { id, userId: session.user.id },
          });

          if (!item) {
            return yield* new NotFoundError({ id });
          }

          return item;
        }, toQueryError),

        list: Effect.fn("TodosRepository.list")(function* (session) {
          const items = yield* db.query.todos.findMany({
            where: { userId: session.user.id },
          });
          return items;
        }, toQueryError),

        create: Effect.fn("TodosRepository.create")(function* (session, item) {
          const newItem = yield* db
            .insert(todos)
            .values({ ...item, userId: session.user.id })
            .returning()
            .pipe(itemOrServerError);

          return newItem;
        }, toQueryError),

        update: Effect.fn("TodosRepository.update")(function* (
          session,
          id,
          item,
        ) {
          const newItem = yield* db
            .update(todos)
            .set(item)
            .where(and(eq(todos.id, id), eq(todos.userId, session.user.id)))
            .returning()
            .pipe((effect) => itemOrNotFoundError(id, effect));

          return newItem;
        }, toQueryError),

        delete: Effect.fn("TodosRepository.delete")(function* (session, id) {
          yield* db
            .delete(todos)
            .where(and(eq(todos.id, id), eq(todos.userId, session.user.id)))
            .returning({ id: todos.id })
            .pipe((effect) => itemOrNotFoundError(id, effect));
        }, toQueryError),
      });
    }),
  );
}
