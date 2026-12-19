# @repo/db

Drizzle on SQLite, exposed as Effect services. Server-side only.

- `DBService` is a Drizzle client over `@effect/sql-sqlite-bun`. Repositories depend on it.
- Repositories take and return `@repo/domain` types and map query errors to `DBQueryError`. The SQL is logged, never sent to clients.
- Type-level checks fail the build when the domain schemas drift from the tables.
- A plain `bun:sqlite` client is exported separately for better-auth, so it never reaches browser code.

`DB_URL` sets the SQLite file. It defaults to `data/data.db` at the repo root, whichever directory the command runs from.

## Commands

Run these from this directory:

| Command               | Purpose                              |
| --------------------- | ------------------------------------ |
| `bun run db:push`     | Apply the schema directly            |
| `bun run db:generate` | Write a migration for schema changes |
| `bun run db:migrate`  | Apply pending migrations             |

From the root, `bun run db:generate` regenerates the better-auth schema first.
