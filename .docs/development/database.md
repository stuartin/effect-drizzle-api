# Database

<!-- stack-effect:guide -->

<!-- stack-effect:section sqlite -->

## Migrate and check SQLite

From the SQLite package directory, apply its migrations and check the connection.

```sh
bun run db:migrate
bun run db:health
```

The health check prints `Database is healthy`. The default `packages/db` package stores its database at `data/app.sqlite` under the workspace root. Named packages use their full path under `data/`. For example, `packages/ledger` uses `data/packages/ledger/app.sqlite`. Add new migrations under `src/migrations/` in the package.

<!-- stack-effect:end sqlite -->
