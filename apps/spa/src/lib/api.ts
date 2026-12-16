import { Api } from "@repo/domain/Api";
import { Config, Effect } from "effect";
import { FetchHttpClient } from "effect/http";
import { AtomHttpApi } from "effect-atom-svelte";
import { SpaConfig } from "./config";

export class ApiClient extends AtomHttpApi.Service<ApiClient>()(
  "demo/TodosHttp",
  {
    api: Api,
    baseUrl: Effect.runSync(SpaConfig.pipe(Config.map(({ origin }) => origin))),
    httpClient: FetchHttpClient.layer,
  },
) {}
