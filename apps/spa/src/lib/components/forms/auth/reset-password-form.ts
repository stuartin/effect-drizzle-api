import { Schema } from "effect";
import { Form } from "effect-atom-svelte";
import { ConfirmPasswordSchema } from "./shared-auth";

export const ResetPasswordForm = Form.make(
  Schema.Struct({
    password: ConfirmPasswordSchema,
  }),
);
