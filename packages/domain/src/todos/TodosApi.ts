import { DBID } from "@repo/db/types";
import { Schema } from "effect";
import { HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from "effect/http-api";
import { ApiError, ApiNotFoundError, ApiQueryError } from "../errors";
import { InsertTodos, Todo, UpdateTodos } from "./Todos";

export class TodoGroup extends HttpApiGroup.make("todos")
  .add(
    HttpApiEndpoint.get("get", "/:id", {
      params: { id: DBID },
      success: Todo,
      error: [ApiNotFoundError, ApiQueryError],
    }),
  )
  .add(
    HttpApiEndpoint.get("list", "/", {
      success: Schema.Array(Todo),
      error: ApiQueryError,
    }),
  )
  .add(
    HttpApiEndpoint.post("create", "/", {
      payload: InsertTodos,
      success: Todo.pipe(HttpApiSchema.status(201)),
      error: [ApiError, ApiQueryError],
    }),
  )
  .add(
    HttpApiEndpoint.put("update", "/:id", {
      params: { id: DBID },
      payload: UpdateTodos,
      success: Todo,
      error: [ApiNotFoundError, ApiError, ApiQueryError],
    }),
  )
  .add(
    HttpApiEndpoint.delete("delete", "/:id", {
      params: { id: DBID },
      success: HttpApiSchema.NoContent,
      error: [ApiQueryError],
    }),
  )
  .prefix("/todos") {}
