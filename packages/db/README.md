# @repo/db

Drizzle ORM on SQLite, exposed as Effect services.

See the [project README](../../README.md) for installation and workspace commands.

## Exports

| Import                    | Contents                                                                                |
| ------------------------- | --------------------------------------------------------------------------------------- |
| `@repo/db`                | `DB` service: a Drizzle client over `@effect/sql-sqlite-node`, plus `DB.layer`          |
| `@repo/db/TodoRepository` | `TodoRepository` service and layer; `SelectTodos`, `InsertTodos`, `UpdateTodos` schemas |
| `@repo/db/types`          | `DBID` schema and the generic `Repository<Select, Insert, Update>` type                 |
| `@repo/db/errors`         | `DBNotFoundError`, `DBError`, and Drizzle's `EffectDrizzleQueryError`                   |

`src/schema.ts` defines the tables. `src/relations.ts` registers them for the relational query API (`db.query.*`). `drizzle-orm/effect-schema` derives the repository schemas from the tables, and `@repo/domain` builds the HTTP contracts from those.

Consumers provide `DB.layer` under the repository layer:

```ts
TodoRepository.layer.pipe(Layer.provide(DB.layer));
```

## Database

`DB_URL` sets the SQLite file path. It is resolved from the process working directory and defaults to `./data.db`. `drizzle.config.ts` reads the same setting.

Run from this directory:

| Command               | Purpose                                                 |
| --------------------- | ------------------------------------------------------- |
| `bun run db:push`     | Apply `src/schema.ts` directly to the database          |
| `bun run db:generate` | Write a SQL migration for schema changes to `./drizzle` |

Run `bun run type-check` from this directory to check TypeScript. This package has no development server.
