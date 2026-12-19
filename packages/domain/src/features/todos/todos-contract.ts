import { Schema } from "effect";
import {
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
  OpenApi,
} from "effect/http-api";
import { ApiError, ApiNotFoundError, ApiQueryError } from "../../errors";
import { EntityId } from "../../shared";
import { Todo, TodoInsert, TodoUpdate } from "./todos-schema";

export class TodosGroup extends HttpApiGroup.make("todos")
  .add(
    HttpApiEndpoint.get("get", "/:id", {
      params: { id: EntityId },
      success: Todo,
      error: [ApiNotFoundError, ApiQueryError],
    }).annotate(OpenApi.Description, "Get a todo"),
  )
  .add(
    HttpApiEndpoint.get("list", "/", {
      success: Schema.Array(Todo),
      error: ApiQueryError,
    }).annotate(OpenApi.Description, "List all todos"),
  )
  .add(
    HttpApiEndpoint.post("create", "/", {
      payload: TodoInsert,
      success: Todo.pipe(HttpApiSchema.status(201)),
      error: [ApiError, ApiQueryError],
    }).annotate(OpenApi.Description, "Create a todo"),
  )
  .add(
    HttpApiEndpoint.patch("update", "/:id", {
      params: { id: EntityId },
      payload: TodoUpdate,
      success: Todo,
      error: [ApiNotFoundError, ApiError, ApiQueryError],
    }).annotate(OpenApi.Description, "Update a todo"),
  )
  .add(
    HttpApiEndpoint.delete("delete", "/:id", {
      params: { id: EntityId },
      success: HttpApiSchema.NoContent,
      error: [ApiNotFoundError, ApiQueryError],
    }).annotate(OpenApi.Description, "Delete a todo"),
  )
  .prefix("/todos")
  .annotate(OpenApi.Title, "Todos")
  .annotate(OpenApi.Description, "Todo operations") {}
