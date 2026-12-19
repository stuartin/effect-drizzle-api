import { eq } from "drizzle-orm";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-orm/effect-schema";
import { Context, Effect, Layer, Schema } from "effect";
import { DBService } from "../database";
import { DBNotFoundError } from "../errors";
import { todos } from "../schema";
import { DBID, type Repository } from "../types";
import { itemOrDBError, itemOrNotFoundError } from "../utils";

export const SelectTodos = createSelectSchema(todos, {
  id: DBID,
});
export const InsertTodos = createInsertSchema(todos, {
  id: DBID.pipe(Schema.optionalKey),
});
export const UpdateTodos = createUpdateSchema(todos, {
  id: DBID.pipe(Schema.optionalKey),
});

export class TodoRepository extends Context.Service<
  TodoRepository,
  Repository<
    typeof SelectTodos.Type,
    typeof InsertTodos.Type,
    typeof UpdateTodos.Type
  >
>()("TodoRepository") {
  static readonly layer = Layer.effect(
    TodoRepository,
    Effect.gen(function* () {
      const db = yield* DBService;

      return TodoRepository.of({
        get: Effect.fn("TodoRepository.get")(function* (id) {
          const item = yield* db.query.todos.findFirst({
            where: {
              id,
            },
          });

          if (!item) {
            return yield* new DBNotFoundError({ id });
          }

          return item;
        }),
        list: Effect.fn("TodoRepository.list")(function* () {
          const items = yield* db.query.todos.findMany();
          return items;
        }),
        create: Effect.fn("TodoRepository.create")(function* (item) {
          const newItem = yield* db
            .insert(todos)
            .values(item)
            .returning()
            .pipe(itemOrDBError);

          return newItem;
        }),
        update: Effect.fn("TodoRepository.update")(function* (id, item) {
          const newItem = yield* db
            .update(todos)
            .set(item)
            .where(eq(todos.id, id))
            .returning()
            .pipe((effect) => itemOrNotFoundError(id, effect));

          return newItem;
        }),
        delete: Effect.fn("TodoRepository.delete")(function* (id) {
          yield* db
            .delete(todos)
            .where(eq(todos.id, id))
            .returning({ id: todos.id })
            .pipe((effect) => itemOrNotFoundError(id, effect));
        }),
      });
    }),
  );
}
