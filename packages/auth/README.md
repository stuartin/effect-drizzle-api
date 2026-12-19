# @repo/auth

[better-auth](https://www.better-auth.com) with email and password sign-in, stored in the `@repo/db` SQLite database. Server-side only.

See the [project README](../../README.md) for installation and workspace commands.

## Exports

| Import       | Contents                                                                                                        |
| ------------ | --------------------------------------------------------------------------------------------------------------- |
| `@repo/auth` | `auth` (the better-auth instance), `AuthService`, and `AuthLayer`, which mounts the handler at `/api/v1/auth/*` |

## Schema

better-auth's tables are generated into `packages/db/src/schema/auth-schema.ts`. After changing the better-auth config in `src/auth.ts`, run `bun run db:generate` from the project root. It runs this package's `auth:generate` script, then writes the migration in `@repo/db`.

## Configuration

| Variable             | Purpose                                                                                                                            |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `APP_URL`            | The origin users open (default `http://localhost:5173`, the Vite dev server). better-auth's base URL and the only origin it trusts |
| `BETTER_AUTH_SECRET` | Signing secret. Optional in development; required in production                                                                    |

Both are read through Effect `Config` in `src/config.ts` (`AuthConfig`). The secret is a `Config.Redacted`, so it never appears in logs.

Run `bun run type-check` to check TypeScript.
