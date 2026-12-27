<script lang="ts">
  import { useAtomSuspense } from "effect-atom-svelte";
  import { sessionAtom } from "#lib/atoms/auth-atoms.ts";
  import { goto } from "$app/navigation";
  import { page } from "$app/state";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();

  const session = useAtomSuspense(sessionAtom);
  const current = $derived(await session.current);

  // Only same-site paths, so a crafted link can't send the user elsewhere.
  const redirect = $derived.by(() => {
    const to = page.url.searchParams.get("redirect");
    return to?.startsWith("/") && !to.startsWith("//") && !to.startsWith("/\\")
      ? to
      : "/todos";
  });

  // Covers visiting while logged in, and a successful login or register:
  // both refetch the session.
  $effect(() => {
    if (current) void goto(redirect, { replaceState: true });
  });
</script>

{#if !current}
  {@render children()}
{/if}
