import { HttpApi } from "effect/http-api";
import { TodosGroup } from "./features/todos/todos-api";

export const API_PREFIX = "/api/v1";

export const Api = HttpApi.make("Api").add(TodosGroup).prefix(API_PREFIX);
