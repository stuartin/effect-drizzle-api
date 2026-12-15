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

| Path                | Description                     |
| ------------------- | ------------------------------- |
| `GET /docs`         | Scalar API reference (OpenAPI)  |
| `GET /todos`        | List all todos                  |
| `GET /todos/:id`    | Get a todo (404 if missing)     |
| `POST /todos`       | Create a todo (`201`)           |
| `PATCH /todos/:id`  | Update a todo's title or status |
| `DELETE /todos/:id` | Delete a todo (`204`)           |

```sh
curl -X POST http://localhost:9000/todos \
  -H 'Content-Type: application/json' \
  -d '{"title":"Write the README"}'
```

## Workspaces

| Workspace                                                | Responsibility                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------ |
| [apps/api](apps/api)                                     | Bun HTTP server: Todo handlers, CORS, Scalar docs at `/docs`       |
| [packages/domain](packages/domain)                       | HTTP API contracts (`Api`, `TodoGroup`) and HTTP error mappings    |
| [packages/db](packages/db)                               | Drizzle schema, `DB` service, `TodoRepository`, drizzle-kit config |
| [packages/config-typescript](packages/config-typescript) | Shared `tsconfig` base                                             |

Each workspace README covers its own configuration and commands.

## Configuration

The API reads its settings from `apps/api/.env`. Bun loads that file from the working directory, so run the app from `apps/api`.

| Variable                 | Default                                  | Purpose                                         |
| ------------------------ | ---------------------------------------- | ----------------------------------------------- |
| `SERVER_PORT`            | `9000`                                   | HTTP port                                       |
| `SERVER_HOST`            | `localhost`                              | Bind address                                    |
| `SERVER_IDLE_TIMEOUT`    | `120`                                    | Idle connection timeout in seconds              |
| `SERVER_ALLOWED_ORIGINS` | `http://localhost:3000`                  | Comma-separated browser origins allowed by CORS |
| `DB_URL`                 | `./data.db` (from the working directory) | Path to the SQLite database file                |

`DB_URL` is resolved from the process working directory. The example `.env` sets it to `../../packages/db/data.db`, so the API and drizzle-kit share one database file.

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

<details>
<summary>Initial scaffold</summary>

This project was first generated with [Stack Effect](https://stack-effect.lloydrichards.dev) under the name `tfc-effect-2`. The workspace `package.json` still uses that name. The original SQLite storage was later replaced with Drizzle. The command below records the original selection only:

```sh
bunx stack-effect@latest create tfc-effect-2 --target workspace/tfc-effect-2:workspace-agents-md,workspace-quality-biome,workspace-server-http-api-docs-effect-apis,workspace-server-http-api-effect-apis,workspace-sqlite-guide --target package-db/db:package-db-sqlite,package-db-todo-repository --target package/domain:domain-api-contracts,domain-todo-contracts,domain-todo-http-contracts --target server/api:server-http-api,server-http-api-docs,server-http-api-todos,server-todo-persistence --typescript 6 --monorepo turbo --lint biome --format biome --no-git --yes
```

</details>
