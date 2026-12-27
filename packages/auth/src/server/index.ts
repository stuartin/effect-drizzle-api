import { createId } from "@paralleldrive/cuid2";
import { type BetterAuthOptions, betterAuth } from "better-auth";
import { openAPI } from "better-auth/plugins";
import { Effect, Option, Redacted } from "effect";
import { HttpEffect, HttpRouter } from "effect/http";
import { AuthConfig, BETTER_AUTH_COOKIE_PREFIX } from "../config";

export type MakeAuthOptions = {
  readonly database: BetterAuthOptions["database"];
  readonly basePath: `/${string}`;
};

/**
 * Builds the better-auth instance.
 * Should only be called from @repo/db as it owns the database instances
 */
export const makeAuth = ({ database, basePath }: MakeAuthOptions) => {
  const { appUrl, secret } = Effect.runSync(AuthConfig);

  return betterAuth({
    baseURL: appUrl.origin,
    secret: Option.getOrUndefined(Option.map(secret, Redacted.value)),
    basePath,
    emailAndPassword: {
      enabled: true,
      // TODO: send this by email once an email provider is set up.
      // Just logs to console for now
      sendResetPassword: ({ user, url }) =>
        Effect.runPromise(
          Effect.logInfo("auth: password reset requested").pipe(
            Effect.annotateLogs({ email: user.email, url }),
          ),
        ),
      revokeSessionsOnPasswordReset: true,
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: true,
      // TODO: send this by email once an email provider is set up.
      // Just logs to console for now
      sendVerificationEmail: ({ user, url }) =>
        Effect.runPromise(
          Effect.logInfo("auth: email verification requested").pipe(
            Effect.annotateLogs({ email: user.email, url }),
          ),
        ),
    },
    advanced: {
      cookiePrefix: BETTER_AUTH_COOKIE_PREFIX,
      database: { generateId: () => createId() },
    },
    database,
    plugins: [openAPI({ path: "/" })],
  });
};

/** The better-auth instance type, inferred from the real config and its plugins. */
export type Auth = ReturnType<typeof makeAuth>;
export type AuthSession = Auth["$Infer"]["Session"];

/** Mounts better-auth's routes under its `basePath`. */
export const AuthApiLayer = (auth: Auth) =>
  HttpRouter.add(
    "*",
    `${auth.options.basePath}/*`,
    HttpEffect.fromWebHandler(auth.handler),
  );
