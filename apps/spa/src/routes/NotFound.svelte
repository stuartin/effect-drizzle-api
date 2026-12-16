<script lang="ts">
  import { Button } from "$lib/components/ui/button/index.js";
  import { p } from "../router";
</script>

<section class="grid gap-4">
  <h1 class="text-3xl font-semibold tracking-tight">Page not found</h1>
  <div>
    <Button href={p("/")} variant="outline">Go home</Button>
  </div>
</section>
