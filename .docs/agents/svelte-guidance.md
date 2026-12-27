# Svelte guidance

Read this guide before changing the SPA in `apps/spa`. Match how nearby code in `src/lib/atoms` and `src/lib/components` already does the same thing.

## Setup

- SvelteKit runs as a static SPA (`ssr = false`). Do not add `+page.server.ts`, `+server.ts`, form actions or `load` functions. Data comes from atoms.
- Svelte 5 runes with `experimental.async`: you can `await` in scripts, `$derived` and markup.
- Import with `#lib/*`, not relative paths that climb out of the folder.
- From the workspace, import only `@repo/domain` and `@repo/auth/client`; everything else ends up in the browser bundle.

## UI

- Always use a shadcn-svelte component when one fits; never hand-style raw HTML to look like one. Add missing ones from `apps/spa` with `bun x shadcn-svelte@latest add <name>` ([docs](https://www.shadcn-svelte.com/llms.txt)).
- Treat `src/lib/components/ui/` as generated code: don't edit it. Pass a `class`/`variant`, or wrap it in a component under `src/lib/components/<feature>/`.
- Icons come from `@lucide/svelte/icons/<name>`.

## Custom components

Declare props as a named `Props` type, not inline in `$props()`:

```svelte
<script lang="ts">
  type Props = { todo?: Todo; onSaved?: () => void };

  let { todo, onSaved }: Props = $props();
</script>
```

## Data and atoms

Read the effect-atom-svelte docs first: https://atom.jarrednorris.dev/llms.txt. Use `src/lib/atoms/todos-atoms.ts` and `auth-atoms.ts` as references.

- Every backend call goes through `ApiClient` or `AuthClient` (`src/lib/api.ts`) and an atom in `src/lib/atoms/<feature>-atoms.ts`. No direct `fetch`, no `$state` copies of server data.
- If an endpoint is missing, add it to the `@repo/domain` contract and the server, not as a one-off call in the SPA.
- Mutations pipe through `Reactivity.mutation(keys)` so queries refetch, and `toastOnError(title)` from `#lib/errors.ts` so failures show a toast.
- Use record keys per feature: `{ todos: [] }` for lists, `{ todos: [id] }` for one item. Invalidating an item key also refreshes the list.
- Wrap per-item atoms in `Atom.family`. Calls on one shared `runtime.fn` atom interrupt each other.
- Read queries with `useAtomSuspense` inside a `<svelte:boundary>` with `pending` and `failed` snippets.

## Forms

Use `Form.make` and `useForm` from effect-atom-svelte; don't add another form library. Use `todo-form.svelte` and `register-form.svelte` as references.

- Define the form Schema in `src/lib/components/forms/<feature>/<name>-form.ts`. Reuse the `@repo/domain` Schema when one exists so client and server validate the same way.
- Submit through `useForm`'s `submit.atom`, not by calling the mutation yourself.
- Lay out fields with the shadcn `field` components, and give each `Field.Error` `class="min-h-5"` so errors don't shift the layout.

## Check the change

Run `bun run check` from the workspace root. `svelte-check` must pass with no errors or warnings.
