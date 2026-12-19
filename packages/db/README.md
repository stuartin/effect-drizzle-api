# @repo/db

Drizzle ORM on SQLite, exposed as Effect services. Server-side only: do not import it from the SPA.

See the [project README](../../README.md) for installation and workspace commands.

## Exports

| Import                  | Contents                                                                            |
| ----------------------- | ----------------------------------------------------------------------------------- |
| `@repo/db`              | `DBService`: a Drizzle client over `@effect/sql-sqlite-bun`, plus `DBService.layer` |
| `@repo/db/repos`        | `TodosRepository` service and layer                                                 |
| `@repo/db/types`        | The generic `Repository<Select, Insert, Update>` type                               |
| `@repo/db/schema`       | Drizzle tables and relations, for libraries such as better-auth                     |
| `@repo/db/bun-database` | `bunDB`: a plain (non-Effect) Drizzle client over `bun:sqlite`, for better-auth     |

Consumers provide `DBService.layer` under the repository layer:

```ts
TodosRepository.layer.pipe(Layer.provide(DBService.layer));
```

## Schema

| File                                   | Contents                                                                            |
| -------------------------------------- | ----------------------------------------------------------------------------------- |
| `src/schema/app-schema.ts`             | App tables (`todos`) and their relations                                            |
| `src/schema/auth-schema.ts`            | better-auth tables. Generated: run `bun run db:generate` from the root              |
| `src/schema/relations/index.ts`        | Combines all relations for the relational query API (`db.query.*`)                  |
| `src/schema/app-schema-type-checks.ts` | Fails type-check when the hand-written `@repo/domain` schemas drift from the tables |

The Todo schemas live in `@repo/domain`, written by hand so the browser never loads Drizzle. Repositories take and return those types, and convert Drizzle query errors into `DBQueryError` (the SQL is logged, not sent to clients).

## Database

`DB_URL` sets the SQLite file path. It defaults to `data/data.db` at the project root, resolved from the location of `src/config.ts` rather than the working directory. The server, drizzle-kit and the better-auth CLI run from different directories but share one file. A relative `DB_URL` resolves from the process working directory. Set `DB_URL` when you run a bundled build, as the Docker image does.

Run from this directory:

| Command               | Purpose                                                 |
| --------------------- | ------------------------------------------------------- |
| `bun run db:push`     | Apply the schema directly to the database               |
| `bun run db:generate` | Write a SQL migration for schema changes to `./drizzle` |
| `bun run db:migrate`  | Apply pending migrations from `./drizzle`               |

From the project root, `bun run db:generate` regenerates `auth-schema.ts` from `@repo/auth` first, then writes the migration.

Run `bun run type-check` to check TypeScript.
