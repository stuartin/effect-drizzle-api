# @repo/server

Effect HTTP server on Bun. It implements the contracts from `@repo/domain`, stores data through `@repo/db`, mounts better-auth from `@repo/auth`, and serves the built SPA.

See the [project README](../../README.md) for installation and workspace commands.

## Run

Create the database first (`bun run db:push` in `packages/db`). Then, from the project root:

```sh
cp .env.example .env
bun run dev
```

`bun run dev` also starts the SPA dev server. To run only the server, use `bun run dev` in this directory. Either way the server starts from the project root, so Bun loads the root `.env`.

The server listens on `http://localhost:9000`:

| Path              | Serves                               |
| ----------------- | ------------------------------------ |
| `/api/v1`         | Scalar API reference                 |
| `/api/v1/todos`   | Todo endpoints                       |
| `/api/v1/auth/*`  | better-auth                          |
| everything else   | The built SPA from `public/`         |

The server does not create the database or run migrations at startup.

## Configuration

| Variable                 | Default                 | Purpose                                                           |
| ------------------------ | ----------------------- | ----------------------------------------------------------------- |
| `SERVER_PORT`            | `9000`                  | HTTP port                                                         |
| `SERVER_HOST`            | `localhost`             | Bind address                                                      |
| `SERVER_IDLE_TIMEOUT`    | `120`                   | Idle connection timeout in seconds                                |
| `SERVER_ALLOWED_ORIGINS` | `http://localhost:5173` | Comma-separated browser origins allowed by CORS                   |
| `DB_URL`                 | `data/data.db`          | SQLite file; a relative value resolves from the working directory |

Server settings are defined in `src/config.ts`. `DB_URL` is read by `@repo/db`, and the `BETTER_AUTH_*` variables by better-auth.

The SPA calls the API on its own origin (Vite proxies `/api` in development), so CORS only matters for browsers on other origins.

## Edit the server

| File               | Purpose                                                    |
| ------------------ | ---------------------------------------------------------- |
| `src/index.ts`     | Composes the API, auth, docs, SPA, CORS and Bun server layers |
| `src/api/todos.ts` | Todo handlers that delegate to `TodosRepository`           |
| `src/api/docs.ts`  | Scalar docs at `/api/v1`                                   |
| `src/config.ts`    | Server configuration                                       |

## Build

`bun run build` copies the SPA build (`../spa/build`) into `public/` and bundles the server to `dist/`. `@repo/spa` is a devDependency only so that Turbo builds the SPA first. Run `bun run build` from the project root so that happens.

Run `bun run type-check` to check TypeScript.
