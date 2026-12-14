import { Api } from "@repo/domain/Api";
import { HttpApiScalar } from "effect/http-api";

export const ApiDocsRoutes = HttpApiScalar.layer(Api, {
  path: "/docs",
  scalar: { withDefaultFonts: false },
});
