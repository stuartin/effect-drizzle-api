import { Schema } from "effect";

/** A database row id: a positive integer. */
export const DBID = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1));
export type DBID = typeof DBID.Type;
