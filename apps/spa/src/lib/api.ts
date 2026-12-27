import {
  AtomAuthClient,
  createAuthClient,
  inferAdditionalFields,
} from "@repo/auth/client";
import type { Auth } from "@repo/auth/client/types";
import { API_PREFIX, Api } from "@repo/domain/api";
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

export class AuthClient extends AtomAuthClient.Service<AuthClient>()(
  "@repo/spa/AuthClient",
  {
    client: () =>
      createAuthClient({
        baseURL: window.location.origin,
        basePath: `${API_PREFIX}/auth`,
        plugins: [inferAdditionalFields<Auth>()],
      }),
  },
) {}
