import { integer, snakeCase, text } from "drizzle-orm/sqlite-core";

// todos
export const todos = snakeCase.table("todos", {
  id: integer().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  completed: integer({ mode: "boolean" }).notNull().default(false),
  createdAt: integer({ mode: "timestamp" }).notNull(),
});
