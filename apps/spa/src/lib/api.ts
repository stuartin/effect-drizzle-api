import { Api } from "@repo/domain/api";
import { FetchHttpClient } from "effect/http";
import { AtomHttpApi } from "effect-atom-svelte";

export class ApiClient extends AtomHttpApi.Service<ApiClient>()(
  "@repo/spa/ApiClient",
  {
    api: Api,
    baseUrl: window.location.origin,
    httpClient: FetchHttpClient.layer,
  },
) {}
