import { Schema } from "effect";

export const EntityId = Schema.Int.check(Schema.isGreaterThanOrEqualTo(1));
export type EntityId = typeof EntityId.Type;
