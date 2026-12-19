import { Schema } from "effect";

/** The id of a stored entity: a positive integer. */
export const EntityId = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1));
export type EntityId = typeof EntityId.Type;
