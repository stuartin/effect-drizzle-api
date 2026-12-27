<script lang="ts">
  import { useAtomSuspense } from "effect-atom-svelte";
  import { sessionAtom } from "#lib/atoms/auth-atoms.ts";
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();

  const session = useAtomSuspense(sessionAtom);
  const current = $derived(await session.current);

  $effect(() => {
    if (!current) {
      const redirect = encodeURIComponent(page.url.pathname + page.url.search);
      void goto(`/auth/login?redirect=${redirect}`, { replaceState: true });
    }
  });
</script>

{#if current}
  {@render children()}
{/if}
