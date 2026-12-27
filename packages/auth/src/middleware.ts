import { Context, Effect, Layer } from "effect";
import { HttpServerRequest } from "effect/http";
import { HttpApiMiddleware, HttpApiSecurity } from "effect/http-api";
import { BETTER_AUTH_COOKIE_PREFIX } from "./config";
import { UnauthorizedError } from "./errors";
import { createEffectAuth } from "./lib/auth-proxy";
import type { Auth, AuthSession } from "./server";

export class AuthSessionService extends Context.Service<
  AuthSessionService,
  AuthSession
>()("@repo/auth/AuthSessionService") {}

export class AuthMiddleware extends HttpApiMiddleware.Service<
  AuthMiddleware,
  { provides: AuthSessionService }
>()("AuthMiddleware", {
  error: UnauthorizedError,
  security: {
    cookie: HttpApiSecurity.apiKey({
      in: "cookie",
      key: `${BETTER_AUTH_COOKIE_PREFIX}.session_token`,
    }),
  },
}) {}

export const AuthMiddlewareLayer = (auth: Auth) =>
  Layer.sync(AuthMiddleware, () => {
    const api = createEffectAuth(auth);

    return AuthMiddleware.of({
      cookie: Effect.fn("auth.middleware")(function* (httpEffect) {
        const request = yield* HttpServerRequest.HttpServerRequest;

        // Log the real failure on the server; the client only gets a 401.
        const session = yield* api
          .getSession({ headers: request.headers })
          .pipe(
            Effect.tapError((error) =>
              Effect.logError("auth.middleware: auth.getSession failed", error),
            ),
            Effect.mapError(() => new UnauthorizedError()),
          );

        // No cookie, or an invalid or expired session: getSession returns null instead of failing.
        if (!session) {
          yield* Effect.logWarning("auth.middleware: No valid session");
          return yield* new UnauthorizedError();
        }

        return yield* Effect.provideService(
          httpEffect,
          AuthSessionService,
          session,
        );
      }),
    });
  });
