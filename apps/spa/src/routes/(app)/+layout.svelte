<script lang="ts">
  import AppHeader from "#lib/components/layout/app-header.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<div class="flex flex-col min-h-svh">
  <AppHeader />
  <main class="flex-1 mx-auto px-4 py-8 w-full max-w-5xl">
    {@render children()}
  </main>
</div>
