import { Api } from "@repo/domain/api";
import { FetchHttpClient } from "effect/http";
import { AtomHttpApi } from "effect-atom-svelte";

export class ApiClient extends AtomHttpApi.Service<ApiClient>()(
  "demo/TodosHttp",
  {
    api: Api,
    baseUrl: window.location.origin,
    httpClient: FetchHttpClient.layer,
  },
) {}
