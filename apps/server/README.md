# server-api

Effect HTTP server for the Todo API. It implements the contracts from `@repo/domain` and stores data through `@repo/db`.

See the [project README](../../README.md) for installation and workspace commands.

## Run

Create the database first (`bun run db:push` in `packages/db`). Then run from this directory:

```sh
cp .env.example .env
bun run dev
```

The server listens on `http://localhost:9000`. The API reference is at `/api/v1`, and the Todo endpoints are under `/api/v1/todos`. Every other path serves the built SPA from `public/`.

The server does not create the database or run migrations at startup.

## Configuration

Bun loads `.env` from this directory at startup.

| Variable                 | Default                 | Purpose                                                           |
| ------------------------ | ----------------------- | ----------------------------------------------------------------- |
| `SERVER_PORT`            | `9000`                  | HTTP port                                                         |
| `SERVER_HOST`            | `localhost`             | Bind address                                                      |
| `SERVER_IDLE_TIMEOUT`    | `120`                   | Idle connection timeout in seconds                                |
| `SERVER_ALLOWED_ORIGINS` | `http://localhost:3000` | Comma-separated browser origins allowed by CORS                   |
| `DB_URL`                 | `packages/db/data.db`   | SQLite file; a relative value resolves from the working directory |

Server settings are defined in `src/config.ts`. `DB_URL` is read by `@repo/db`.

## Edit the server

| File               | Purpose                                            |
| ------------------ | -------------------------------------------------- |
| `src/index.ts`     | Composes the API, docs, CORS and Bun server layers |
| `src/api/Todos.ts` | Todo handlers that delegate to `TodoRepository`    |
| `src/api/Docs.ts`  | Scalar docs at `/api/v1`                           |
| `src/config.ts`    | Server configuration                               |

Run `bun run build` to bundle the server to `dist/`, or `bun run type-check` to check TypeScript.
