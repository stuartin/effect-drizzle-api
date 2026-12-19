import { BunHttpServer, BunRuntime } from "@effect/platform-bun";
import * as BunPath from "@effect/platform-bun/BunPath";
import { AuthLayer } from "@repo/auth";
import { DBService } from "@repo/db";
import { Api } from "@repo/domain/api";
import { Array as Arr, Effect, Layer, String as Str } from "effect";
import { HttpRouter, HttpStaticServer } from "effect/http";
import { HttpApiBuilder } from "effect/http-api";
import { Path } from "effect/Path";
import { DocsLayer } from "./api/docs";
import { TodosLayer } from "./api/todos";
import { ServerConfig } from "./config";

const ApiLayers = HttpApiBuilder.layer(Api).pipe(
  Layer.provide(TodosLayer),
  Layer.provide(DBService.layer),
);

const SpaLayer = HttpStaticServer.layer({
  root: Effect.runSync(
    Path.useSync((path) => path.resolve(import.meta.dir, "../public")).pipe(
      Effect.provide(BunPath.layer),
    ),
  ),
  spa: true,
});

// NOTE: Modules append additional routers through Layer.mergeAll.
const AllRoutesLayers = Layer.mergeAll(
  AuthLayer,
  DocsLayer,
  ApiLayers,
  SpaLayer,
);

// NOTE: Modules append additional server layers through Layer.mergeAll.
const ServerLayers = Layer.mergeAll(BunHttpServer.layerConfig(ServerConfig));

const main = Effect.gen(function* () {
  const config = yield* ServerConfig;
  const allowedOrigins = Arr.map(
    Str.split(config.allowedOrigins, ","),
    Str.trim,
  );

  yield* Effect.logInfo("CORS allowed origins").pipe(
    Effect.annotateLogs({ allowedOrigins }),
  );

  const CorsRouters = AllRoutesLayers.pipe(
    Layer.provide(
      HttpRouter.cors({
        allowedOrigins,
        allowedMethods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization", "B3", "traceparent"],
        exposedHeaders: ["Retry-After"],
        credentials: true,
      }),
    ),
  );

  return HttpRouter.serve(CorsRouters).pipe(Layer.provide(ServerLayers));
}).pipe(Layer.unwrap, Layer.launch);

BunRuntime.runMain(main);
