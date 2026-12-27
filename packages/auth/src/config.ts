import { Config } from "effect";

export const BETTER_AUTH_COOKIE_PREFIX = "auth";

export const AuthConfig = Config.all({
  appUrl: Config.URL("APP_URL").pipe(
    Config.withDefault(new URL("http://localhost:5173")),
  ),
  secret: Config.Redacted("BETTER_AUTH_SECRET").pipe(Config.option),
});
