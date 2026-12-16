<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { p } from "../router";
</script>

<section class="gap-4 grid">
  <h1 class="font-semibold text-3xl tracking-tight">Home</h1>
  <p class="text-muted-foreground">Svelte SPA + Effect v4 API + Drizzle</p>
  <div>
    <Button href={p("/todos")}>View todos</Button>
  </div>
</section>
