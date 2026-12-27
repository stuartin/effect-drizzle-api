<script lang="ts">
  import "./layout.css";
  import { RegistryProvider } from "effect-atom-svelte";
  import { ModeWatcher } from "mode-watcher";
  import favicon from "#lib/assets/favicon.svg";
  import AppFooter from "#lib/components/layout/app-footer.svelte";
  import { Toaster } from "#lib/components/ui/sonner/index.js";
  import type { LayoutProps } from "./$types";

  let { children }: LayoutProps = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />
<Toaster />

<div class="flex flex-col min-h-svh">
  <div class="flex flex-col flex-1">
    <RegistryProvider>
      {@render children()}
    </RegistryProvider>
  </div>
  <AppFooter />
</div>
