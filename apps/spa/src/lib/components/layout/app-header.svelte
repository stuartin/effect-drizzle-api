<script lang="ts">
  import { useAtomSuspense } from "effect-atom-svelte";
  import { sessionAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import { Skeleton } from "#lib/components/ui/skeleton/index.js";
  import { page } from "$app/state";
  import ModeToggle from "./mode-toggle.svelte";
  import UserMenu from "./user-menu.svelte";

  const session = useAtomSuspense(sessionAtom);

  const links = [
    { href: "/", label: "Home", requiresAuth: false },
    { href: "/todos", label: "Todos", requiresAuth: true },
  ];
</script>

<header class="bg-background/95 supports-backdrop-filter:bg-background/60 backdrop-blur border-b sticky top-0 z-40">
  <nav class="flex items-center gap-1 mx-auto px-4 h-14 max-w-5xl">
    <a href="/" class="mr-4 font-semibold">effect-drizzle</a>

    {#snippet navLinks(loggedIn: boolean)}
      {#each links.filter((link) => loggedIn || !link.requiresAuth) as link (link.href)}
        <Button
          href={link.href}
          variant={page.url.pathname === link.href ? "secondary" : "ghost"}
          size="sm"
        >
          {link.label}
        </Button>
      {/each}
    {/snippet}

    <svelte:boundary>
      {@render navLinks(Boolean(await session.current))}

      {#snippet pending()}
        {@render navLinks(false)}
      {/snippet}

      {#snippet failed()}
        {@render navLinks(false)}
      {/snippet}
    </svelte:boundary>

    <div class="flex items-center gap-2 ml-auto">
      <ModeToggle />
      <svelte:boundary>
        {@const current = await session.current}
        {#if current}
          <UserMenu user={current.user} />
        {:else}
          <Button href="/auth/login" size="sm">Log in</Button>
        {/if}

        {#snippet pending()}
          <Skeleton class="rounded-full size-8" />
        {/snippet}

        {#snippet failed()}
          <Button href="/auth/login" size="sm">Log in</Button>
        {/snippet}
      </svelte:boundary>
    </div>
  </nav>
</header>
