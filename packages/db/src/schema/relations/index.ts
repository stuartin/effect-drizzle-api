import { appRelations } from "../app-schema";
import { authRelations } from "../auth-schema";

export const relations = {
  ...authRelations,
  ...appRelations,
};
