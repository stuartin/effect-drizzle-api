# effect-drizzle-api

A Todo HTTP API built with [Effect](https://effect.website) v4 and [Drizzle ORM](https://orm.drizzle.team) on SQLite. It runs on Bun in a Turborepo monorepo.

The Drizzle table is the single source of truth. Drizzle's `effect-schema` integration derives Effect schemas from it. Those schemas are reused as HTTP API contracts, and Scalar renders the OpenAPI docs from the contracts.

```text
schema.ts (Drizzle table)
  └─► TodoRepository  — select/insert/update schemas + CRUD service   (@repo/db)
        └─► Todo, InsertTodos, UpdateTodos, TodoGroup — HTTP contracts  (@repo/domain)
              └─► handlers, CORS, Scalar docs, Bun server               (apps/api)
```

## Requirements

- Bun 1.4.2 (`packageManager` in `package.json`)
- Node.js 24 or later

## Get started

From the project root:

```sh
bun install
```

Create the SQLite database from the Drizzle schema:

```sh
cd packages/db
bun run db:push
```

By default this creates `packages/db/data.db`. The file is gitignored.

Configure and start the API:

```sh
cd apps/api
cp .env.example .env
bun run dev
```

The server listens on `http://localhost:9000`:

| Path                       | Description                           |
| -------------------------- | ------------------------------------- |
| `GET /api/v1`              | Scalar API reference (OpenAPI)        |
| `GET /api/v1/todos`        | List all todos                        |
| `GET /api/v1/todos/:id`    | Get a todo (404 if missing)           |
| `POST /api/v1/todos`       | Create a todo (`201`)                 |
| `PATCH /api/v1/todos/:id`  | Update a todo's title or status       |
| `DELETE /api/v1/todos/:id` | Delete a todo (`204`, 404 if missing) |

Every other path serves the SPA. In development, the Vite dev server proxies `/api` to this server.

```sh
curl -X POST http://localhost:9000/api/v1/todos \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write the README"}'
```

## Run with Docker

The production image serves the API, the docs and the built SPA from one Bun process on port 9000. better-auth needs a secret in production, so put `BETTER_AUTH_SECRET` in a `.env` file at the project root (gitignored), which Compose reads. Then, from the project root:

```sh
echo "BETTER_AUTH_SECRET=$(openssl rand -base64 32)" >> .env
docker compose up --build
```

Then open `http://localhost:9000`.

| Service   | What it does                                                                   |
| --------- | ------------------------------------------------------------------------------ |
| `migrate` | Applies pending migrations from `packages/db/drizzle`, then exits              |
| `server`  | Starts after `migrate` succeeds and serves the app with `DB_URL=/data/data.db` |

The SQLite database, and its WAL files, live in the `db-data` named volume mounted at `/data`, so data survives container rebuilds. `migrate` runs `drizzle-kit migrate` on every `up` and skips migrations already applied, so run `bun run db:generate` in `packages/db` after a schema change and rebuild. Run `docker compose down -v` to delete the database.

Keep host port 9000: the SPA calls the API at `http://localhost:9000`, the `SPA_ORIGIN` default in `apps/spa/src/lib/config.ts`.

## Workspaces

| Workspace                                                | Responsibility                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------ |
| [apps/api](apps/api)                                     | Bun HTTP server: Todo handlers, CORS, Scalar docs at `/api/v1`     |
| [packages/domain](packages/domain)                       | HTTP API contracts (`Api`, `TodoGroup`) and HTTP error mappings    |
| [packages/db](packages/db)                               | Drizzle schema, `DB` service, `TodoRepository`, drizzle-kit config |
| [packages/config-typescript](packages/config-typescript) | Shared `tsconfig` base                                             |

Each workspace README covers its own configuration and commands.

## Configuration

The API reads its settings from `apps/api/.env`. Bun loads that file from the working directory, so run the app from `apps/api`.

| Variable                 | Default                 | Purpose                                         |
| ------------------------ | ----------------------- | ----------------------------------------------- |
| `SERVER_PORT`            | `9000`                  | HTTP port                                       |
| `SERVER_HOST`            | `localhost`             | Bind address                                    |
| `SERVER_IDLE_TIMEOUT`    | `120`                   | Idle connection timeout in seconds              |
| `SERVER_ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated browser origins allowed by CORS |
| `DB_URL`                 | `packages/db/data.db`   | Path to the SQLite database file                |

If `DB_URL` is not set, the API and drizzle-kit both use `packages/db/data.db`, whatever the working directory. A relative `DB_URL` resolves from the process working directory.

## Commands

Run these from the project root:

| Command               | Purpose                                        |
| --------------------- | ---------------------------------------------- |
| `bun run dev`         | Start all workspaces that define `dev` (Turbo) |
| `bun run check`       | Lint, then type-check every workspace          |
| `bun run type-check`  | Type-check every workspace                     |
| `bun run lint`        | Lint with Biome                                |
| `bun run format`      | Format with Biome                              |
| `bun run build`       | Build workspaces that define `build`           |
| `bun run test`        | Run tests in workspaces that define `test`     |
| `bun run db:generate` | Generate a SQL migration from schema changes   |

Database commands, run from `packages/db`:

| Command               | Purpose                                           |
| --------------------- | ------------------------------------------------- |
| `bun run db:push`     | Apply the current schema directly to the database |
| `bun run db:generate` | Write a SQL migration to `packages/db/drizzle`    |

## Add a resource

To add a resource alongside Todos:

1. **Table**: add it to `packages/db/src/schema.ts` and register it in `relations.ts`.
2. **Repository**: create `packages/db/src/<name>/<Name>Repository.ts`. Derive the schemas with `createSelectSchema`, `createInsertSchema` and `createUpdateSchema`, then implement the `Repository` type from `types.ts`. Export it in `packages/db/package.json`.
3. **Contracts**: in `packages/domain/src/<name>/`, annotate the derived schemas and define an `HttpApiGroup`. Add it to `Api` in `src/Api.ts`.
4. **Handlers**: in `apps/api/src/api/<Name>.ts`, implement the group with `HttpApiBuilder.group`. Provide the layer in `src/index.ts`.
5. Run `bun run db:push` (or `db:generate`) and `bun run check`.

## Project guides

- [Project guides](.docs/README.md): workspace commands and feature guides
- [Effect guidance](.docs/agents/effect-guidance.md): version-matched Effect APIs and conventions. Read it before changing Effect code.
