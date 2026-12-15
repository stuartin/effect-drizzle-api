import { eq } from "drizzle-orm";
import {
  createInsertSchema,
  createSelectSchema,
  createUpdateSchema,
} from "drizzle-orm/effect-schema";
import { Context, Effect, Layer } from "effect";
import { DB } from "../database";
import { DBNotFoundError } from "../errors";
import { todos } from "../schema";
import type { Repository } from "../types";
import { itemOrDBError } from "../utils";

export const SelectTodos = createSelectSchema(todos);
export const InsertTodos = createInsertSchema(todos);
export const UpdateTodos = createUpdateSchema(todos);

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
      const db = yield* DB;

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
          const items = yield* db.query.todos.findMany().pipe(
            Effect.catchTag("EffectDrizzleQueryError", (err) => {
              console.log(JSON.stringify(err.cause));
              return Effect.succeed([]);
            }),
          );

          // const items = yield* db
          //   .select()
          //   .from(todos)
          //   .pipe(
          //     Effect.catchTag("EffectDrizzleQueryError", (err) => {
          //       console.log(JSON.stringify(err.cause));
          //       return Effect.fail(err);
          //     }),
          //   );

          yield* Effect.log({ items });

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
            .pipe(itemOrDBError);

          return newItem;
        }),
        delete: Effect.fn("TodoRepository.delete")(function* (id) {
          yield* db.delete(todos).where(eq(todos.id, id));
        }),
      });
    }),
  );
}
