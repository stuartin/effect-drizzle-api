import { DBError, DBNotFoundError } from "@repo/db/errors";
import { HttpApiSchema } from "effect/http-api";

export const ApiNotFoundError = DBNotFoundError.pipe(HttpApiSchema.status(404));
export const ApiError = DBError.pipe(HttpApiSchema.status(500));
