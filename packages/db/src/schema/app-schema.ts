import { createId } from "@paralleldrive/cuid2";
import { defineRelationsPart, sql } from "drizzle-orm";
import { index, integer, snakeCase, text } from "drizzle-orm/sqlite-core";
import { users } from "./auth-schema";

// todos
export const todos = snakeCase.table(
  "todos",
  {
    id: text().primaryKey().$defaultFn(createId),
    userId: text()
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: text().notNull(),
    completed: integer({ mode: "boolean" }).notNull().default(false),
    createdAt: integer({ mode: "timestamp_ms" })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`),
    updatedAt: integer({ mode: "timestamp_ms" })
      .notNull()
      .default(sql`(unixepoch('subsec') * 1000)`)
      .$onUpdate(() => sql`(unixepoch('subsec') * 1000)`),
  },
  (t) => [index("todos_user_id_idx").on(t.userId)],
);

// relations
export const appRelations = defineRelationsPart({ todos, users }, (r) => ({
  todos: {
    user: r.one.users({
      from: r.todos.userId,
      to: r.users.id,
      optional: false,
    }),
  },
  users: {
    todos: r.many.todos({
      from: r.users.id,
      to: r.todos.userId,
    }),
  },
}));
