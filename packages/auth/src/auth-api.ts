import { API_PREFIX } from "@repo/domain/api";
import { Effect, Layer } from "effect";
import { HttpRouter } from "effect/http";
import { AuthService } from "./auth";

export const AuthLayer = Layer.unwrap(
  Effect.gen(function* () {
    const authService = yield* AuthService;

    return HttpRouter.add("*", `${API_PREFIX}/auth/*`, authService.handler);
  }),
).pipe(Layer.provide(AuthService.layer));
