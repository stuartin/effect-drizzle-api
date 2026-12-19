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

| Variable             | Purpose                                                         |
| -------------------- | --------------------------------------------------------------- |
| `BETTER_AUTH_SECRET` | Signing secret. Optional in development; required in production |
| `BETTER_AUTH_URL`    | Public base URL of the server                                   |

Run `bun run type-check` to check TypeScript.
