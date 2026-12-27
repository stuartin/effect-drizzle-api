# effect-drizzle-api

A Todo app on Bun: an [Effect](https://effect.website) v4 HTTP API, [Drizzle](https://orm.drizzle.team) on SQLite, [better-auth](https://www.better-auth.com) and a SvelteKit SPA, in a Turborepo monorepo.

## Architecture

```text
@repo/auth     better-auth: makeAuth, session type, AuthMiddleware
  └─► @repo/domain   schemas, errors, HttpApi contracts (browser-safe)
        ├─► @repo/db       Drizzle tables, DBService, repositories, auth instance
        ├─► apps/spa       SvelteKit SPA with a client derived from the contract
        └─► apps/server    implements the contract, mounts auth, serves docs and the SPA
```

- **Contract first.** `@repo/domain` defines each feature's schemas and `HttpApiGroup`. The server implements them, the SPA gets a typed client from them, and Scalar renders OpenAPI docs from them.
- **Hand-written schemas, checked against Drizzle.** The browser never loads Drizzle. `@repo/db` has type-level checks that fail the build when the schemas and tables drift apart.
- **Same origin.** The server serves the built SPA, and Vite proxies `/api` in development, so there is no CORS layer.

## Get started

Requires Bun 1.4.2 and Node.js 24+.

```sh
bun install
cp .env.example .env
bun run --cwd packages/db db:push
bun run dev
```

The SPA runs at `http://localhost:5173` and the API docs at `http://localhost:9000/api/v1`.

## Docker

```sh
echo "BETTER_AUTH_SECRET=$(openssl rand -base64 32)" >> .env
docker compose up --build
```

A one-off `migrate` service applies pending migrations, then the server starts on `http://localhost:9000`. The database lives in the `db-data` volume.

## Commands

| Command               | Purpose                                            |
| --------------------- | -------------------------------------------------- |
| `bun run dev`         | Start the server and the SPA                       |
| `bun run check`       | Lint and type-check everything                     |
| `bun run build`       | Build the SPA, then bundle the server with it      |
| `bun run test`        | Run tests                                          |
| `bun run db:generate` | Regenerate the auth schema and write a migration   |
| `bun run db:migrate`  | Apply pending migrations                           |

Configuration is read from the root `.env`. See [.env.example](.env.example).

## Add a feature

1. **Contract**: schemas and an `HttpApiGroup` in `@repo/domain`, added to `Api`.
2. **Table**: a Drizzle table in `@repo/db`, with a drift check against the schemas.
3. **Repository**: an Effect service in `@repo/db` that takes and returns the domain types.
4. **Handlers**: implement the group in `apps/server` and provide its layer.
5. **UI**: atoms and components in `apps/spa`.

Then run `bun run db:generate` and `bun run check`.

## Guides

- [Project guides](.docs/README.md)
- [Effect guidance](.docs/agents/effect-guidance.md)
