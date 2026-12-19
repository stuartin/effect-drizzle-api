import { HttpApi } from "effect/http-api";
import { TodosGroup } from "./features/todos/todos-contract";

export const API_PREFIX = "/api/v1";

export const Api = HttpApi.make("Api").add(TodosGroup).prefix(API_PREFIX);
