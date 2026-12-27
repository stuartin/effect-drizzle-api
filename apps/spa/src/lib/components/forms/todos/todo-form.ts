import { TodoInsert } from "@repo/domain/todos";
import { Form } from "effect-atom-svelte";

export const TodoForm = Form.make(TodoInsert, { validateOn: "input" });
