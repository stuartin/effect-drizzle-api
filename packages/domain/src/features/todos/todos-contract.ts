import { AuthMiddleware } from "@repo/auth/middleware";
import { Schema } from "effect";
import {
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";
import { NotFoundError, QueryError, ServerError } from "../../errors";
import { EntityId } from "../../shared";
import { Todo, TodoInsert, TodoUpdate } from "./todos-schema";

export class TodosGroup extends HttpApiGroup.make("todos")
  .add(
    HttpApiEndpoint.get("get", "/:id", {
      params: { id: EntityId },
      success: Todo,
      error: [NotFoundError, QueryError],
    }).annotate(OpenApi.Description, "Get a todo"),
  )
  .add(
    HttpApiEndpoint.get("list", "/", {
      success: Schema.Array(Todo),
      error: [QueryError],
    }).annotate(OpenApi.Description, "List all todos"),
  )
  .add(
    HttpApiEndpoint.post("create", "/", {
      payload: TodoInsert,
      success: Todo.pipe(HttpApiSchema.status(201)),
      error: [ServerError, QueryError],
    }).annotate(OpenApi.Description, "Create a todo"),
  )
  .add(
    HttpApiEndpoint.patch("update", "/:id", {
      params: { id: EntityId },
      payload: TodoUpdate,
      success: Todo,
      error: [NotFoundError, ServerError, QueryError],
    }).annotate(OpenApi.Description, "Update a todo"),
  )
  .add(
    HttpApiEndpoint.delete("delete", "/:id", {
      params: { id: EntityId },
      success: HttpApiSchema.NoContent,
      error: [NotFoundError, QueryError],
    }).annotate(OpenApi.Description, "Delete a todo"),
  )
  .middleware(AuthMiddleware)
  .prefix("/todos")
  .annotate(OpenApi.Title, "Todos")
  .annotate(OpenApi.Description, "Todo operations") {}
