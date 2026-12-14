import { Schema } from "effect";

export class NotFoundError extends Schema.TaggedError<NotFoundError>()(
  "NotFoundError",
  { id: Schema.Int },
) {}

export class DBError extends Schema.TaggedError<DBError>()("DBError", {
  message: Schema.String,
}) {}
