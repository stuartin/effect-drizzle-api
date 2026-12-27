import { Data, Effect, Schema } from "effect";

/** Failure of an effectified Better Auth call, the same on server and client. */
export class BetterAuthApiError extends Data.TaggedError("BetterAuthApiError")<{
  /** HTTP status, e.g. `401`. */
  readonly status: number;
  /** Better Auth's error code, e.g. `"INVALID_EMAIL_OR_PASSWORD"`. */
  readonly code: string | undefined;
  readonly message: string;
}> {}

// the same as an TaggedApiError, but set manually because we cant import form @repo/domain
export class UnauthorizedError extends Schema.Error<UnauthorizedError>(
  "UnauthorizedError",
)(
  Schema.TaggedStruct("UnauthorizedError", {
    message: Schema.String.pipe(
      Schema.optional,
      Schema.withConstructorDefault(
        Effect.succeed("Unauthorized. Missing or invalid authentication."),
      ),
    ),
  }).annotate({ identifier: "UnauthorizedError" }),
  {
    httpApiStatus: 401,
    description: "Unauthorized. Missing or invalid authentication.",
  },
) {}
