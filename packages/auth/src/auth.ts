import { drizzleAdapter } from "@better-auth/drizzle-adapter/relations-v2";
import { bunDB } from "@repo/db/bun-database";
import * as schema from "@repo/db/schema";
import { API_PREFIX } from "@repo/domain/api";
import { betterAuth } from "better-auth";
import { Context, Effect, Layer } from "effect";
import { HttpEffect } from "effect/http";

export const auth = betterAuth({
  basePath: `${API_PREFIX}/auth`,
  emailAndPassword: { enabled: true },
  database: drizzleAdapter(bunDB, {
    provider: "sqlite",
    schema,
  }),
});

export class AuthService extends Context.Service<AuthService>()(
  "@repo/auth/AuthService",
  {
    make: Effect.sync(() => {
      return {
        auth,
        handler: HttpEffect.fromWebHandler(auth.handler),
      };
    }),
  },
) {
  static readonly layer = Layer.effect(this, this.make);
}
