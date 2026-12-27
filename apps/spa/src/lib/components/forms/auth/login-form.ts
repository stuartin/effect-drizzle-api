import { Schema } from "effect";
import { Form } from "effect-atom-svelte";
import { EmailSchema, PasswordSchema } from "./shared-auth";

export const LoginForm = Form.make(
  Schema.Struct({
    email: EmailSchema,
    password: PasswordSchema,
  }),
);
