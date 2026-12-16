import { HttpApi } from "effect/http-api";
import { TodoGroup } from "./todos/TodosApi";

export const API_PREFIX = "/api/v1";

export const Api = HttpApi.make("Api").add(TodoGroup).prefix(API_PREFIX);
