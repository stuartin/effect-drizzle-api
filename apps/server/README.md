# @repo/server

Effect HTTP server on Bun. It implements the `@repo/domain` contract with handlers that delegate to `@repo/db` repositories, mounts `@repo/auth`, serves Scalar docs at `/api/v1`, and serves the built SPA for every other path.

The entry point composes everything as layers: route layers are merged and served on the Bun server layer. Add a feature by implementing its group with `HttpApiBuilder.group` and providing the layer to the API.

The server does not create the database or run migrations.

## Commands

| Command              | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| `bun run dev`        | Run the server alone (reads the root `.env`)    |
| `bun run build`      | Copy in the SPA build and bundle to `dist/`     |

Run `build` from the root so Turbo builds the SPA first.
