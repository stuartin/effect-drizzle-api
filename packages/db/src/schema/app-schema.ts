import { createId } from "@paralleldrive/cuid2";
import { defineRelations, sql } from "drizzle-orm";
import { integer, snakeCase, text } from "drizzle-orm/sqlite-core";

// todos
export const todos = snakeCase.table("todos", {
  id: text().primaryKey().$defaultFn(createId),
  title: text().notNull(),
  completed: integer({ mode: "boolean" }).notNull().default(false),
  createdAt: integer({ mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`),
  updatedAt: integer({ mode: "timestamp_ms" })
    .notNull()
    .default(sql`(unixepoch('subsec') * 1000)`)
    .$onUpdate(() => sql`(unixepoch('subsec') * 1000)`),
});

// relations
export const appRelations = defineRelations({ todos }, () => ({}));
