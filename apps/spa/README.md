# @repo/spa

SvelteKit single-page app (static adapter, no SSR) for the Todo API. It uses [shadcn-svelte](https://www.shadcn-svelte.com) components and [effect-atom-svelte](https://atom.jarrednorris.dev) to call the API through a client typed by `@repo/domain`.

See the [project README](../../README.md) for installation and workspace commands.

## Run

From the project root, `bun run dev` starts this app on `http://localhost:5173` together with the server. Vite proxies `/api` to the server on port 9000.

## API origin

The client calls the API on the page's own origin (`src/lib/config.ts`): the server serves the built SPA in production, and Vite proxies `/api` in development. To call an API on another origin, set `VITE_API_ORIGIN` when you build, and add the SPA's origin to the server's `SERVER_ALLOWED_ORIGINS`.

## Layout

| Path                          | Contents                                                    |
| ----------------------------- | ----------------------------------------------------------- |
| `src/lib/api.ts`              | `ApiClient`, the typed HTTP client                          |
| `src/lib/todos.ts`            | Todo query and mutation atoms                               |
| `src/lib/components/todos/`   | Todo components                                             |
| `src/lib/components/ui/`      | shadcn-svelte components                                    |
| `src/routes/`                 | Pages                                                       |

Import only from `@repo/domain` here, never from `@repo/db` or `@repo/auth`: everything imported ends up in the browser bundle.

To add a shadcn-svelte component, run `bun x shadcn-svelte@latest add <name>` from this directory.

## Commands

| Command              | Purpose                                         |
| -------------------- | ----------------------------------------------- |
| `bun run dev`        | Start the Vite dev server                       |
| `bun run build`      | Build static files to `build/`                  |
| `bun run preview`    | Preview the build                               |
| `bun run type-check` | Run svelte-check                                |
