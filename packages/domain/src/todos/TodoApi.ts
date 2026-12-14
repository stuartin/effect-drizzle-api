import { DBID } from "@repo/db/types";
import { Schema } from "effect";
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api";
import { ApiError, ApiNotFoundError } from "../errors";
import { InsertTodos, Todo, UpdateTodos } from "./Todo";

export class TodoGroup extends HttpApiGroup.make("todos")
  .add(
    HttpApiEndpoint.get("get", "/:id", {
      params: { id: DBID },
      success: Todo,
      error: ApiNotFoundError,
    }),
  )
  .add(
    HttpApiEndpoint.get("list", "/", {
      success: Schema.Array(Todo),
      error: ApiError,
    }),
  )
  .add(
    HttpApiEndpoint.post("create", "/", {
      payload: InsertTodos,
      success: Todo.pipe(HttpApiSchema.status(201)),
      error: ApiError,
    }),
  )
  .add(
    HttpApiEndpoint.put("update", "/:id", {
      params: { id: DBID },
      payload: UpdateTodos,
      success: Todo,
      error: ApiError,
    }),
  )
  .add(
    HttpApiEndpoint.delete("delete", "/:id", {
      params: { id: DBID },
      success: HttpApiSchema.NoContent,
      error: ApiError,
    }),
  )
  .prefix("/todos") {}

export const TodoApi = HttpApi.make("TodoApi").add(TodoGroup);
