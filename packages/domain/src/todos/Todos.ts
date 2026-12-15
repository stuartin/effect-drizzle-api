import {
  InsertTodos as Insert,
  SelectTodos as Select,
  UpdateTodos as Update,
} from "@repo/db/TodoRepository";
import { Struct } from "effect";

export const Todo = Select.annotate({
  identifier: "Todo", // Required for it to appear as a named Model in Scalar
  description: "A todo item",
});

export type Todo = typeof Todo.Type;

export const InsertTodos = Insert.mapFields(
  Struct.omit(["id", "createdAt", "updatedAt"]),
).mapFields(
  Struct.evolve({
    title: (field) =>
      field.annotate({
        description: "The todo title",
      }),
    completed: (field) =>
      field.annotate({
        description: "Whether the todo is complete or not",
      }),
  }),
);
export type InsertTodos = typeof InsertTodos.Type;

export const UpdateTodos = Update.mapFields(
  Struct.omit(["id", "createdAt", "updatedAt"]),
).mapFields(
  Struct.evolve({
    title: (field) =>
      field.annotate({
        description: "The todo title",
      }),
    completed: (field) =>
      field.annotate({
        description: "Whether the todo is complete or not",
      }),
  }),
);
export type UpdateTodos = typeof UpdateTodos.Type;
