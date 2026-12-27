import { Effect, Schema } from "effect";
import { EntityId } from "./shared";

/**
 * `Schema.TaggedError` for errors returned by the API. TaggedError leaves the
 * encoded struct unnamed, so OpenAPI names it `<Tag>Encoded`; this names it
 * `<Tag>`.
 */
export const TaggedApiError =
  <Self>() =>
  <Tag extends string, const Fields extends Schema.Struct.Fields>(
    tag: Tag,
    fields: Fields,
    annotations?: Schema.Annotations.Declaration<
      Self,
      readonly [Schema.TaggedStruct<Tag, Fields>]
    >,
  ) =>
    Schema.Error<Self>(tag)(
      Schema.TaggedStruct(tag, fields).annotate({ identifier: tag }),
      annotations,
    );

export class NotFoundError extends TaggedApiError<NotFoundError>()(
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

export class ServerError extends TaggedApiError<ServerError>()(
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

export class QueryError extends TaggedApiError<QueryError>()(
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
