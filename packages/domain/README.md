# @repo/domain

The HTTP contract shared by the server and the SPA: Effect schemas, typed errors and the `HttpApi`. It depends only on `effect` and `@repo/auth` (for `AuthMiddleware` and `UnauthorizedError`) so it stays browser-safe. Never import server code here.

Each feature has its own folder, with a schema file (annotated for OpenAPI) and a contract file (the `HttpApiGroup`). Each group is added to `Api` and exported from the package. When a contract changes, update the server handlers and the SPA together.
