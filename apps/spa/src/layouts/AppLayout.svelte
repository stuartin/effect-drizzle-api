<script lang="ts">
  import ExternalLinkIcon from "@lucide/svelte/icons/external-link";
  import { isActiveLink, type LayoutProps } from "sv-router";
  import { p } from "../router";

  let { children }: LayoutProps = $props();

  const linkClass =
    "rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";
</script>

<div class="flex min-h-svh flex-col">
  <header class="border-b">
    <nav class="mx-auto flex max-w-5xl items-center gap-1 px-4 py-3">
      <a href={p("/")} class="mr-4 font-semibold">effect-drizzle</a>
      <a
        href={p("/")}
        class={linkClass}
        {@attach isActiveLink({ className: "bg-muted text-foreground" })}
      >
        Home
      </a>
      <a
        href={p("/todos")}
        class={linkClass}
        {@attach isActiveLink({ className: "bg-muted text-foreground" })}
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

  <main class="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
    {@render children()}
  </main>
</div>
