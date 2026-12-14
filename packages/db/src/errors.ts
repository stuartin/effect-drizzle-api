import { Schema } from "effect";

export class DBNotFoundError extends Schema.TaggedError<DBNotFoundError>()(
  "NotFoundError",
  { id: Schema.Int },
) {}

export class DBError extends Schema.TaggedError<DBError>()("DBError", {
  message: Schema.String,
}) {}

export { EffectDrizzleQueryError } from "drizzle-orm/effect-core";
