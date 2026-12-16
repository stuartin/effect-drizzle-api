<script lang="ts">
  import { RegistryProvider } from "effect-atom-svelte";
  import { Router } from "sv-router";
  import "./router";
</script>

<RegistryProvider>
  <Router />
</RegistryProvider>
