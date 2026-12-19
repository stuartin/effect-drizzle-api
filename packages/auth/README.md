# @repo/auth

[better-auth](https://www.better-auth.com) with email and password sign-in, stored in the `@repo/db` database. Server-side only.

Exports the better-auth instance and a router layer that mounts it under `/api/v1/auth`. Settings come from Effect `Config`: `APP_URL` is the base URL and only trusted origin, and `BETTER_AUTH_SECRET` is required in production.

Its tables are generated into `@repo/db`. After changing the auth config, run `bun run db:generate` from the root.
