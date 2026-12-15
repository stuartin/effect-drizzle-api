import {
  InsertTodos as Insert,
  SelectTodos as Select,
  UpdateTodos as Update,
} from "@repo/db/TodoRepository";

export const Todo = Select;
export type Todo = typeof Select.Type;
export const InsertTodos = Insert;
export type InsertTodos = typeof Insert.Type;
export const UpdateTodos = Update;
export type UpdateTodos = typeof Update.Type;
