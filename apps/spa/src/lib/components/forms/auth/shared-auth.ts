import { Schema } from "effect";

export const EmailSchema = Schema.String.check(
  Schema.isPattern(/^\S+@\S+\.\S+$/u, {
    message: "Enter an email address",
  }),
);

export const PasswordSchema = Schema.String.check(
  Schema.isMinLength(8, {
    message: "At least 8 characters",
  }),
);

/** A new password typed twice; a mismatch shows on `confirm`. */
export const ConfirmPasswordSchema = Schema.Struct({
  confirm: Schema.String,
  value: PasswordSchema,
}).check(
  Schema.makeFilter(
    ({ confirm, value }) =>
      confirm === value || {
        issue: "Passwords do not match",
        path: ["confirm"],
      },
  ),
);
