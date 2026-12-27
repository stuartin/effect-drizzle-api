import { Data, Effect, Schema } from "effect";

/** Failure of an effectified Better Auth call, the same on server and client. */
export class BetterAuthApiError extends Data.TaggedError("BetterAuthApiError")<{
  /** HTTP status, e.g. `401`. */
  readonly status: number;
  /** Better Auth's error code, e.g. `"INVALID_EMAIL_OR_PASSWORD"`. */
  readonly code: string | undefined;
  readonly message: string;
}> {}

export class UnauthorizedError extends Schema.TaggedError<UnauthorizedError>()(
  "UnauthorizedError",
  {
    message: Schema.String.pipe(
      Schema.optional,
      Schema.withConstructorDefault(
        Effect.succeed("Unauthorized. Missing or invalid authentication."),
      ),
    ),
  },
  {
    httpApiStatus: 401,
    description: "Unauthorized. Missing or invalid authentication.",
  },
) {}
