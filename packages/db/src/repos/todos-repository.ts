import { NotFoundError } from "@repo/domain/errors";
import type { Todo, TodoInsert, TodoUpdate } from "@repo/domain/todos";
import { eq } from "drizzle-orm";
import { Context, Effect, Layer } from "effect";
import { DBService } from "../database";
import { todos } from "../schema";
import type { Repository } from "../types";
import { itemOrDBError, itemOrNotFoundError, toDBQueryError } from "../utils";

export class TodosRepository extends Context.Service<
  TodosRepository,
  Repository<Todo, TodoInsert, TodoUpdate>
>()("@repo/db/TodosRepository") {
  static readonly layer = Layer.effect(
    TodosRepository,
    Effect.gen(function* () {
      const db = yield* DBService;

      return TodosRepository.of({
        get: Effect.fn("TodosRepository.get")(function* (id) {
          const item = yield* db.query.todos.findFirst({
            where: {
              id,
            },
          });

          if (!item) {
            return yield* new NotFoundError({ id });
          }

          return item;
        }, toDBQueryError),

        list: Effect.fn("TodosRepository.list")(function* () {
          const items = yield* db.query.todos.findMany();
          return items;
        }, toDBQueryError),

        create: Effect.fn("TodosRepository.create")(function* (item) {
          const newItem = yield* db
            .insert(todos)
            .values(item)
            .returning()
            .pipe(itemOrDBError);

          return newItem;
        }, toDBQueryError),

        update: Effect.fn("TodosRepository.update")(function* (id, item) {
          const newItem = yield* db
            .update(todos)
            .set(item)
            .where(eq(todos.id, id))
            .returning()
            .pipe((effect) => itemOrNotFoundError(id, effect));

          return newItem;
        }, toDBQueryError),

        delete: Effect.fn("TodosRepository.delete")(function* (id) {
          yield* db
            .delete(todos)
            .where(eq(todos.id, id))
            .returning({ id: todos.id })
            .pipe((effect) => itemOrNotFoundError(id, effect));
        }, toDBQueryError),
      });
    }),
  );
}
