<script lang="ts">
  import { useAtomSuspense } from "effect-atom-svelte";
  import { sessionAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import { Skeleton } from "#lib/components/ui/skeleton/index.js";

  const session = useAtomSuspense(sessionAtom);
</script>

<section class="justify-items-center gap-6 grid py-16 text-center">
  <h1 class="font-semibold text-4xl sm:text-5xl tracking-tight">
    Keep track of what matters
  </h1>
  <p class="max-w-xl text-muted-foreground text-lg">
    A simple todo app built with Effect, Drizzle and SvelteKit.
  </p>

  <svelte:boundary>
    {@const current = await session.current}
    <div class="flex flex-wrap justify-center gap-3">
      {#if current}
        <Button href="/todos" size="lg">Go to your todos</Button>
      {:else}
        <Button href="/auth/login" size="lg">Log in</Button>
        <Button href="/auth/register" size="lg" variant="outline">
          Create an account
        </Button>
      {/if}
    </div>

    {#snippet pending()}
      <Skeleton class="w-64 h-10" />
    {/snippet}

    {#snippet failed()}
      <Button href="/auth/login" size="lg">Log in</Button>
    {/snippet}
  </svelte:boundary>
</section>
