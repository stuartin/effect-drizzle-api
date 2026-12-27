# @repo/spa

SvelteKit SPA (static adapter, no SSR) using [shadcn-svelte](https://www.shadcn-svelte.com) and [effect-atom-svelte](https://atom.jarrednorris.dev).

The API client is derived from the `@repo/domain` contract and calls the page's own origin. Each feature has atoms for its queries and mutations, and mutations invalidate reactivity keys so queries refetch.

Import only `@repo/domain` and `@repo/auth/client` here: anything imported ends up in the browser bundle.

Add a shadcn-svelte component with `bun x shadcn-svelte@latest add <name>`.
