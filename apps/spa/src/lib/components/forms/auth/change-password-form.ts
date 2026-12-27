import { Schema } from "effect";
import { Form } from "effect-atom-svelte";
import { ConfirmPasswordSchema } from "./shared-auth";

export const ChangePasswordForm = Form.make(
  Schema.Struct({
    current: Schema.String.check(
      Schema.isMinLength(1, { message: "Enter your current password" }),
    ),
    password: ConfirmPasswordSchema,
  }),
);
