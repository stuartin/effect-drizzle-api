import { BunHttpServer, BunRuntime } from "@effect/platform-bun";
import * as BunPath from "@effect/platform-bun/BunPath";
import { AuthMiddlewareLayer } from "@repo/auth/middleware";
import { AuthApiLayer } from "@repo/auth/server";
import { DBService } from "@repo/db";
import { auth } from "@repo/db/auth";
import { Api } from "@repo/domain/api";
import { Effect, Layer } from "effect";
import { HttpRouter, HttpStaticServer } from "effect/http";
import { HttpApiBuilder } from "effect/http-api";
import { Path } from "effect/Path";
import { DocsLayer } from "./api/docs-api";
import { TodosLayer } from "./api/todos-api";
import { ServerConfig } from "./config";

const ApiLayers = HttpApiBuilder.layer(Api).pipe(
  Layer.provide(TodosLayer),
  Layer.provide(DBService.layer),
  Layer.provide(AuthMiddlewareLayer(auth)),
);

const SpaLayer = HttpStaticServer.layer({
  root: Effect.runSync(
    Path.useSync((path) => path.resolve(import.meta.dir, "../public")).pipe(
      Effect.provide(BunPath.layer),
    ),
  ),
  spa: true,
});

const AllRouteLayers = Layer.mergeAll(
  AuthApiLayer(auth),
  DocsLayer,
  ApiLayers,
  SpaLayer,
);

const ServerLayers = Layer.mergeAll(BunHttpServer.layerConfig(ServerConfig));

const main = HttpRouter.serve(AllRouteLayers).pipe(
  Layer.provide(ServerLayers),
  Layer.launch,
);

BunRuntime.runMain(main);
