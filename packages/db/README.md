# @repo/db

Shared Effect package for workspace consumers.

See the [project README](../../README.md) for installation and workspace commands.

## Use and extend

Put each public API in a named file such as `src/X.ts`. Keep its schemas, types, typed errors, and usage examples with the API. If the implementation grows, put private code in `src/internal/x.ts`. Add an export such as `"./X": "./src/X.ts"` to `package.json` so workspace consumers can import the module by subpath.

For local experiments, keep a `scratchpad.ts` at the package root. If a module adds a `scratch` script, run `bun run scratch` from this directory.

For Bun or Node projects, select **Publishable Library** to add a build that emits JavaScript and TypeScript declarations and a pack script that creates an npm tarball.

## SQLite storage

Run from this directory:

```sh
bun run db:migrate
bun run db:health
```

SQLite stores data in `data/<package-path>/app.sqlite` under the project root. The default `packages/db` target uses `data/app.sqlite`. Migrations live in `packages/db/src/migrations`. Defaults resolve from the nearest `stack.effect.json` above the module, independently of the working directory.

`DATABASE_FILE` overrides the database path; explicit relative paths use the process working directory. `MIGRATIONS_DIRECTORY` overrides the migration directory and must be absolute.

The health command and API startup apply pending migrations. For deployment, preserve the project marker and migration assets, or set absolute paths to both resources.

Use `TodoRepository.layer` for Todo persistence. The consuming app provides the database and secure random Layers.

Run `bun run type-check` from this directory to check TypeScript. This package has no separate development server.
