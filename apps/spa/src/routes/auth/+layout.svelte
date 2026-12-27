<script lang="ts">
  import ModeToggle from "#lib/components/layout/mode-toggle.svelte";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<div class="top-4 right-4 absolute">
  <ModeToggle />
</div>

<main class="flex flex-col justify-center items-center px-4 py-8 min-h-svh">
  {@render children()}
</main>
