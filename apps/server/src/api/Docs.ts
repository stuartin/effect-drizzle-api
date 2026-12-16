import { API_PREFIX, Api } from "@repo/domain/Api";
import { HttpApiScalar } from "effect/http-api";

export const DocsLayer = HttpApiScalar.layer(Api, {
  path: API_PREFIX,
  scalar: { withDefaultFonts: false },
});
