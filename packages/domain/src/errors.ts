import {
  DBError,
  DBNotFoundError,
  EffectDrizzleQueryError,
} from "@repo/db/errors";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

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
export const ApiQueryError = EffectDrizzleQueryError.pipe(
  HttpApiSchema.status(500),
  Schema.annotateEncoded({
    identifier: "ApiQueryError",
    description:
      "The server encountered an unexpected error trying to perform the requested query.",
  }),
).annotate({
  description: "ApiQueryError",
});
