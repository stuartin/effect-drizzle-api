# @repo/db

Drizzle ORM on SQLite, exposed as Effect services.

See the [project README](../../README.md) for installation and workspace commands.

## Exports

| Import                    | Contents                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `@repo/db`                | `DB` service: a Drizzle client over `@effect/sql-sqlite-bun`, plus `DB.layer`           |
| `@repo/db/TodoRepository` | `TodoRepository` service and layer; `SelectTodos`, `InsertTodos`, `UpdateTodos` schemas |
| `@repo/db/types`          | `DBID` schema and the generic `Repository<Select, Insert, Update>` type                 |
| `@repo/db/errors`         | `DBNotFoundError`, `DBError`, and Drizzle's `EffectDrizzleQueryError`                   |

`src/schema.ts` defines the tables. `src/relations.ts` registers them for the relational query API (`db.query.*`). `drizzle-orm/effect-schema` derives the repository schemas from the tables, and `@repo/domain` builds the HTTP contracts from those.

Consumers provide `DB.layer` under the repository layer:

```ts
TodoRepository.layer.pipe(Layer.provide(DB.layer));
```

## Database

`DB_URL` sets the SQLite file path. It defaults to `packages/db/data.db`, resolved from this package rather than the working directory, so the API and drizzle-kit share one file. A relative `DB_URL` resolves from the process working directory. `DBConfig` needs the Effect `Path` service; `DB.layer` and `drizzle.config.ts` provide `BunPath.layer`.

Run from this directory:

| Command               | Purpose                                                 |
| --------------------- | ------------------------------------------------------- |
| `bun run db:push`     | Apply `src/schema.ts` directly to the database          |
| `bun run db:generate` | Write a SQL migration for schema changes to `./drizzle` |
| `bun run db:migrate`  | Apply pending migrations from `./drizzle`               |

Run `bun run type-check` from this directory to check TypeScript. This package has no development server.
