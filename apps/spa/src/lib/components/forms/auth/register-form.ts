import { Schema } from "effect";
import { Form } from "effect-atom-svelte";
import { ConfirmPasswordSchema, EmailSchema } from "./shared-auth";

const AcceptTermsSchema = Schema.Boolean.check(
  Schema.makeFilter((agreed) => agreed || "Accept the terms"),
);

const NameSchema = Schema.String.check(
  Schema.isMinLength(3, {
    message: "At least 3 characters",
  }),
);

export const RegisterForm = Form.make(
  Schema.Struct({
    name: NameSchema,
    email: EmailSchema,
    password: ConfirmPasswordSchema,
    terms: AcceptTermsSchema,
  }),
);
