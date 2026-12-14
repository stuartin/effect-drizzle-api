import { BunHttpServer, BunRuntime } from "@effect/platform-bun";
import { Array as Arr, Effect, Layer, String as Str } from "effect";
import { HttpRouter, HttpServer } from "effect/http";
import { ApiDocsRoutes } from "./api/Docs";
import { TodoRoutes } from "./api/Todo";
import { ServerConfig } from "./config";

// NOTE: Modules append additional routers through Layer.mergeAll.
const AllRoutes = Layer.mergeAll(ApiDocsRoutes, TodoRoutes);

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

  const CorsRouters = AllRoutes.pipe(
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

  return HttpRouter.serve(CorsRouters).pipe(
    HttpServer.withLogAddress,
    Layer.provide(ServerLayers),
  );
}).pipe(Layer.unwrap, Layer.launch);

BunRuntime.runMain(main);
