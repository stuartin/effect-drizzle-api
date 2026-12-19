import { Config } from "effect";

/**
 * Auth settings.
 *
 * `APP_URL` is the origin users open in the browser. The server serves the SPA there
 * (and Vite proxies `/api` to the server in development), so better-auth uses it as
 * its base URL and the only origin it trusts.
 *
 * `BETTER_AUTH_SECRET` signs sessions. Optional in development, where better-auth
 * falls back to a default secret; required when `NODE_ENV=production`.
 */
export const AuthConfig = Config.all({
  appUrl: Config.URL("APP_URL").pipe(
    Config.withDefault(new URL("http://localhost:5173")),
  ),
  secret: Config.Redacted("BETTER_AUTH_SECRET").pipe(Config.option),
});
