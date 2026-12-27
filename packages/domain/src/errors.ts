import { Effect, Schema } from "effect";
import { EntityId } from "./shared";

export class NotFoundError extends Schema.TaggedError<NotFoundError>()(
  "NotFoundError",
  {
    id: EntityId,
    message: Schema.String.pipe(
      Schema.optional,
      Schema.withConstructorDefault(
        Effect.succeed(
          "The server cannot find the requested URL or resource with.",
        ),
      ),
    ),
  },
  {
    httpApiStatus: 404,
    description: "The server cannot find the requested URL or resource.",
  },
) {}

export class ServerError extends Schema.TaggedError<ServerError>()(
  "ServerError",
  {
    message: Schema.String.pipe(
      Schema.optional,
      Schema.withConstructorDefault(
        Effect.succeed(
          "The server encountered an unexpected error that prevented it from fulfilling the request.",
        ),
      ),
    ),
  },
  {
    httpApiStatus: 500,
    description:
      "The server encountered an unexpected error that prevented it from fulfilling the request.",
  },
) {}

export class QueryError extends Schema.TaggedError<QueryError>()(
  "QueryError",
  {
    message: Schema.String.pipe(
      Schema.optional,
      Schema.withConstructorDefault(
        Effect.succeed(
          "The server encountered an unexpected error trying to perform the requested query.",
        ),
      ),
    ),
  },
  {
    httpApiStatus: 500,
    description:
      "The server encountered an unexpected error trying to perform the requested query.",
  },
) {}

export { UnauthorizedError } from "@repo/auth/errors";
