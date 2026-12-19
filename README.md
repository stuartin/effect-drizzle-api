# effect-drizzle-api

A Todo app built with [Effect](https://effect.website) v4, [Drizzle ORM](https://orm.drizzle.team) on SQLite, [better-auth](https://www.better-auth.com) and a SvelteKit SPA. It runs on Bun in a Turborepo monorepo.

`@repo/domain` holds the HTTP contracts: Effect schemas and an `HttpApi`. The server implements them, the SPA calls them through a typed client, and Scalar renders the OpenAPI docs from them. The Drizzle tables live in `@repo/db`, which type-checks that the hand-written domain schemas still match them.

```text
@repo/domain  — schemas, errors, HttpApi contracts (effect only; safe for the browser)
  ├─► @repo/db      — Drizzle tables, DBService, TodosRepository
  │     └─► @repo/auth  — better-auth over the same database
  ├─► apps/spa      — SvelteKit SPA with a typed API client
  └─► apps/server   — Bun server: handlers, auth, Scalar docs, the built SPA
```

## Requirements

- Bun 1.4.2 (`packageManager` in `package.json`)
- Node.js 24 or later

## Get started

From the project root:

```sh
bun install
cp .env.example .env
```

Create the SQLite database from the Drizzle schema:

```sh
cd packages/db
bun run db:push
```

By default this creates `data/data.db` at the project root. The file is gitignored.

Start the server and the SPA dev server from the project root:

```sh
bun run dev
```

| URL                            | What it serves                                      |
| ------------------------------ | --------------------------------------------------- |
| `http://localhost:5173`        | SPA (Vite dev server; proxies `/api` to the server) |
| `http://localhost:9000/api/v1` | Scalar API reference (OpenAPI)                      |

The API:

| Path                       | Description                           |
| -------------------------- | ------------------------------------- |
| `GET /api/v1/todos`        | List all todos                        |
| `GET /api/v1/todos/:id`    | Get a todo (404 if missing)           |
| `POST /api/v1/todos`       | Create a todo (`201`)                 |
| `PATCH /api/v1/todos/:id`  | Update a todo's title or status       |
| `DELETE /api/v1/todos/:id` | Delete a todo (`204`, 404 if missing) |
| `/api/v1/auth/*`           | better-auth (email and password)      |

Every other path on port 9000 serves the built SPA from `apps/server/public`, after `bun run build`.

```sh
curl -X POST http://localhost:9000/api/v1/todos \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write the README"}'
```

## Run with Docker

The production image serves the API, the docs and the built SPA from one Bun process on port 9000. better-auth needs a secret in production, so set `BETTER_AUTH_SECRET` in the root `.env`, which Compose reads. If users reach the app somewhere other than `http://localhost:9000`, set `APP_URL` too. Then, from the project root:

```sh
echo "BETTER_AUTH_SECRET=$(openssl rand -base64 32)" >> .env
docker compose up --build
```

Then open `http://localhost:9000`.

| Service   | What it does                                                                   |
| --------- | ------------------------------------------------------------------------------ |
| `migrate` | Applies pending migrations from `packages/db/drizzle`, then exits              |
| `server`  | Starts after `migrate` succeeds and serves the app with `DB_URL=/data/data.db` |

The SQLite database, and its WAL files, live in the `db-data` named volume mounted at `/data`, so data survives container rebuilds. `migrate` runs `drizzle-kit migrate` on every `up` and skips migrations already applied, so run `bun run db:generate` after a schema change and rebuild. Run `docker compose down -v` to delete the database.

The SPA calls the API on its own origin, so you can map the server to any host port.

## Workspaces

| Workspace                                                | Responsibility                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------ |
| [apps/server](apps/server)                               | Bun HTTP server: Todo handlers, auth routes, Scalar docs, SPA      |
| [apps/spa](apps/spa)                                     | SvelteKit SPA (static adapter) with shadcn-svelte and effect-atom  |
| [packages/domain](packages/domain)                       | Schemas, errors and `HttpApi` contracts shared by server and SPA   |
| [packages/db](packages/db)                               | Drizzle schema, `DBService`, `TodosRepository`, drizzle-kit config |
| [packages/auth](packages/auth)                           | better-auth instance and the router layer that mounts it           |
| [packages/config-typescript](packages/config-typescript) | Shared `tsconfig` base                                             |

Each workspace README covers its own configuration and commands.

## Configuration

`bun run dev` starts the server from the project root, so Bun loads the root `.env`. Copy `.env.example` to start.

| Variable              | Default                 | Purpose                                                           |
| --------------------- | ----------------------- | ----------------------------------------------------------------- |
| `SERVER_PORT`         | `9000`                  | HTTP port                                                         |
| `SERVER_HOST`         | `localhost`             | Bind address                                                      |
| `SERVER_IDLE_TIMEOUT` | `120`                   | Idle connection timeout in seconds                                |
| `APP_URL`             | `http://localhost:5173` | The origin users open; better-auth's base URL and trusted origin  |
| `BETTER_AUTH_SECRET`  | better-auth default     | Signing secret; required in production                            |
| `DB_URL`              | `data/data.db`          | SQLite file; a relative value resolves from the working directory |

The `SERVER_*` variables control where the process listens; `APP_URL` is where users reach it. The browser only ever talks to `APP_URL`: the server serves the SPA there, and in development Vite (the `APP_URL` default) proxies `/api` to the server. So every browser request is same-origin, and the server has no CORS layer. Compose sets `APP_URL` to `http://localhost:9000` unless you override it.

## Commands

Run these from the project root:

| Command               | Purpose                                                       |
| --------------------- | ------------------------------------------------------------- |
| `bun run dev`         | Start the server and the SPA dev server (Turbo)               |
| `bun run check`       | Lint, then type-check every workspace, including the SPA      |
| `bun run type-check`  | Type-check every workspace                                    |
| `bun run lint`        | Lint with Biome                                               |
| `bun run format`      | Format with Biome                                             |
| `bun run build`       | Build the SPA, then bundle the server with it                 |
| `bun run test`        | Run tests in workspaces that define `test`                    |
| `bun run db:generate` | Regenerate the better-auth schema, then write a SQL migration |
| `bun run db:migrate`  | Apply pending migrations                                      |

## Add a resource

To add a resource alongside Todos:

1. **Contract**: in `packages/domain/src/features/<name>/`, write the schemas (`<name>-schema.ts`) and an `HttpApiGroup` (`<name>-api.ts`). Add the group to `Api` in `src/api.ts` and export both files in `packages/domain/package.json`.
2. **Table**: add it to `packages/db/src/schema/app-schema.ts` and its relations to `appRelations`. Add a drift check for the new schemas to `src/schema/app-schema-type-checks.ts`.
3. **Repository**: create `packages/db/src/repos/<name>-repository.ts` that implements the `Repository` type from `src/types.ts` with the domain schemas, and export it from `src/repos/index.ts`.
4. **Handlers**: in `apps/server/src/api/<name>.ts`, implement the group with `HttpApiBuilder.group` and provide the layer in `src/index.ts`.
5. Run `bun run db:generate` (or `db:push` in `packages/db`) and `bun run check`.

## Project guides

- [Project guides](.docs/README.md): workspace commands and feature guides
- [Effect guidance](.docs/agents/effect-guidance.md): version-matched Effect APIs and conventions. Read it before changing Effect code.
