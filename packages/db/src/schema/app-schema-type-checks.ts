import type { Todo, TodoInsert, TodoUpdate } from "@repo/domain/todos";
import type { todos } from "./app-schema";

// Fails type-check when the hand-written @repo/domain schemas drift from the tables.

type Assert<T extends true> = T;
type Extends<A, B> = [A] extends [B] ? true : false;

// todos
type TodoRow = typeof todos.$inferSelect;
type NewTodoRow = typeof todos.$inferInsert;
export type TodoSchemaCheck = [
  Assert<Extends<TodoRow, Todo>>,
  Assert<Extends<Todo, TodoRow>>,
  Assert<Extends<TodoInsert & Pick<NewTodoRow, "userId">, NewTodoRow>>,
  Assert<Extends<TodoUpdate, Partial<NewTodoRow>>>,
];
