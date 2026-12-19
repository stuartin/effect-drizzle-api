import type { Todo, TodoInsert, TodoUpdate } from "@repo/domain/todos";
import type { todos } from "./app-schema";

// The schemas in @repo/domain are written by hand. These checks fail
// type-check when they drift from the Drizzle tables in app-schema.ts.

type Assert<T extends true> = T;
type Extends<A, B> = [A] extends [B] ? true : false;

// todos
type TodoRow = typeof todos.$inferSelect;
type NewTodoRow = typeof todos.$inferInsert;

export type TodoSchemaCheck = [
  Assert<Extends<TodoRow, Todo>>,
  Assert<Extends<Todo, TodoRow>>,
  Assert<Extends<TodoInsert, NewTodoRow>>,
  Assert<Extends<TodoUpdate, Partial<NewTodoRow>>>,
];
