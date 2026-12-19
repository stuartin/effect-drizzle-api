<script lang="ts">
  import "./layout.css";
  import ExternalLinkIcon from "@lucide/svelte/icons/external-link";
  import favicon from "#lib/assets/favicon.svg";
  import { page } from "$app/state";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();

  const linkClass =
    "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="flex flex-col min-h-svh">
  <header class="border-b">
    <nav class="flex items-center gap-1 mx-auto px-4 py-3 max-w-5xl">
      <a href={"/"} class="mr-4 font-semibold">effect-drizzle</a>
      <a
        href={"/"}
        class={[
          linkClass,
          page.url.pathname === "/" && "bg-muted text-foreground",
        ]}
      >
        Home
      </a>
      <a
        href={"/todos"}
        class={[
          linkClass,
          page.url.pathname === "/todos" && "bg-muted text-foreground",
        ]}
      >
        Todos
      </a>
      <!-- Served by the API server, not sv-router: `target` stops sv-router intercepting the click. -->
      <a
        href="/api/v1"
        target="_blank"
        rel="noopener noreferrer"
        class="{linkClass} ml-auto inline-flex items-center gap-1.5"
      >
        API docs
        <ExternalLinkIcon class="size-3.5" aria-hidden="true" />
      </a>
    </nav>
  </header>

  <main class="flex-1 mx-auto px-4 py-8 w-full max-w-5xl">
    {@render children()}
  </main>
</div>
