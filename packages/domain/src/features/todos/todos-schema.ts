import { Schema } from "effect";
import { EntityId } from "../../shared";

// @repo/db checks these against the relevant schema table: see src/schema/app-schema-type-checks.ts there.

const title = Schema.String.annotate({ description: "The todo title" });
const completed = Schema.Boolean.annotate({
  description: "Whether the todo is complete or not",
});

export const Todo = Schema.Struct({
  id: EntityId,
  title,
  completed,
  createdAt: Schema.Date,
  updatedAt: Schema.Date,
}).annotate({
  identifier: "Todo", // Required for it to appear as a named Model in Scalar
  description: "A todo item",
});
export type Todo = typeof Todo.Type;

export const TodoInsert = Schema.Struct({
  title,
  completed: Schema.optionalKey(completed),
});
export type TodoInsert = typeof TodoInsert.Type;

export const TodoUpdate = Schema.Struct({
  title: Schema.optionalKey(title),
  completed: Schema.optionalKey(completed),
});
export type TodoUpdate = typeof TodoUpdate.Type;
