import { HttpApi } from "effect/http-api";
import { TodoGroup } from "./todos/TodosApi";

export const Api = HttpApi.make("Api").add(TodoGroup);
