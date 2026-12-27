import { Schema } from "effect";
import { Form } from "effect-atom-svelte";
import { EmailSchema } from "./shared-auth";

export const ForgotPasswordForm = Form.make(
  Schema.Struct({
    email: EmailSchema,
  }),
);
