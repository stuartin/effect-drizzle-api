import { Schema } from "effect";
import { EntityId } from "../../shared";

// Checked against the Drizzle tables in @repo/db: see src/schema/app-schema-type-checks.ts.

const title = Schema.String.check(
  Schema.isMinLength(1, { message: "Enter a title" }),
).annotate({ description: "The todo title" });
const completed = Schema.Boolean.annotate({
  description: "Whether the todo is complete or not",
});

export const Todo = Schema.Struct({
  id: EntityId,
  userId: Schema.String.annotate({
    description: "The id of the user that created the todo",
  }),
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
