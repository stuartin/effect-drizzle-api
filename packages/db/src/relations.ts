import { defineRelations } from "drizzle-orm";
import { todos } from "./schema";

export const relations = defineRelations({ todos }, () => ({}));
