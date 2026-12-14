import { HttpApi } from "effect/http-api";
import { TodoGroup } from "./todos/TodoApi";

export const Api = HttpApi.make("Api").add(TodoGroup);
