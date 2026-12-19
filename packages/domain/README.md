# @repo/domain

The HTTP contract shared by the server and the SPA: Effect schemas, typed errors and the `HttpApi`. It depends only on `effect`, so it is safe to bundle into the browser. Keep it that way: never import `@repo/db` or other server code here.

See the [project README](../../README.md) for installation and workspace commands.

## Exports

| Import                        | Contents                                                                                                             |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| `@repo/domain/api`            | `Api`, the full `HttpApi`, and `API_PREFIX` (`/api/v1`)                                                              |
| `@repo/domain/errors`         | `NotFoundError`, `DBError`, `DBQueryError` and their HTTP mappings (`ApiNotFoundError`, `ApiError`, `ApiQueryError`) |
| `@repo/domain/shared`         | `EntityId`, the id schema                                                                                            |
| `@repo/domain/todos`          | `Todo`, `TodoInsert`, `TodoUpdate` schemas and types                                                                 |
| `@repo/domain/todos/contract` | `TodosGroup`, the Todo endpoints                                                                                     |

## Layout

Each feature lives in `src/features/<name>/`:

- `<name>-schema.ts`: the schemas, with OpenAPI annotations
- `<name>-api.ts`: the `HttpApiGroup`

Add the group to `Api` in `src/api.ts` and export both files in `package.json`. When you change a contract, update the server handlers and the SPA together.

The schemas are written by hand. `@repo/db` checks them against its Drizzle tables in `src/schema/app-schema-type-checks.ts`, so a mismatch fails `bun run check`.

Run `bun run type-check` to check TypeScript.
