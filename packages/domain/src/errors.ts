import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export class DBNotFoundError extends Schema.TaggedError<DBNotFoundError>()(
  "NotFoundError",
  { id: Schema.Int },
) {}

export class DBError extends Schema.TaggedError<DBError>()("DBError", {
  message: Schema.String,
}) {}

/** A query that failed in the database. The SQL is logged on the server and never sent to clients. */
export class DBQueryError extends Schema.TaggedError<DBQueryError>()(
  "QueryError",
  { message: Schema.String },
) {}

export const ApiNotFoundError = DBNotFoundError.pipe(
  HttpApiSchema.status(404),
  Schema.annotateEncoded({
    identifier: "NotFoundError",
    description: "The server cannot find the requested URL or resource.",
  }),
).annotate({
  description: "NotFoundError",
});

export const ApiError = DBError.pipe(
  HttpApiSchema.status(500),
  Schema.annotateEncoded({
    identifier: "ApiError",
    description:
      "The server encountered an unexpected error that prevented it from fulfilling the request.",
  }),
).annotate({
  description: "ApiError",
});

export const ApiQueryError = DBQueryError.pipe(
  HttpApiSchema.status(500),
  Schema.annotateEncoded({
    identifier: "ApiQueryError",
    description:
      "The server encountered an unexpected error trying to perform the requested query.",
  }),
).annotate({
  description: "ApiQueryError",
});
