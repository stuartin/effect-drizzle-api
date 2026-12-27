# @repo/auth

[better-auth](https://www.better-auth.com) with email and password sign-in. It depends on no other workspace package.

- `@repo/auth/server`: `makeAuth` builds the instance (`@repo/db/auth` calls it with the app database), `Auth` and `AuthSession` are inferred from it, and `AuthApiLayer(auth)` mounts its routes.
- `@repo/auth/middleware`: `AuthMiddleware` for contracts, `AuthMiddlewareLayer(auth)` to implement it, and `AuthSessionService` for the session in handlers.
- `@repo/auth/client`: the Effect and atom auth clients. Import types from `@repo/auth/client/types`.
- `@repo/auth/errors`: `UnauthorizedError`, re-exported by `@repo/domain/errors`.

Settings come from Effect `Config`: `APP_URL` is the base URL and only trusted origin, and `BETTER_AUTH_SECRET` is required in production.

After changing the auth config, run `bun run db:generate` from the root to regenerate its tables in `@repo/db`.
