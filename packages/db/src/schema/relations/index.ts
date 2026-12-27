import { appRelations } from "../app-schema";
import { authRelations } from "../auth-schema";

export const relations = {
  ...authRelations,
  ...appRelations,
  users: {
    ...authRelations.users,
    relations: {
      ...authRelations.users.relations,
      ...appRelations.users.relations,
    },
  },
};
