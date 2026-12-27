<script lang="ts">
  import ExternalLinkIcon from "@lucide/svelte/icons/external-link";
  import { API_PREFIX } from "@repo/domain/api";
  import { Button } from "#lib/components/ui/button/index.js";
</script>

<!-- Darker than the page: muted in light mode; no theme token is darker
     than the dark background, so dark mode uses a translucent black. -->
<footer class="bg-muted dark:bg-black/40 border-t">
  <div
    class="flex flex-col items-center gap-1 mx-auto px-4 py-6 max-w-5xl text-muted-foreground text-sm"
  >
    <p>&copy; 2026 app-demo</p>
    <!-- Served by the server, not a SvelteKit route, so open it as a real page. -->
    <Button
      href={API_PREFIX}
      target="_blank"
      rel="noreferrer"
      variant="link"
      size="sm"
      class="p-0 h-auto text-muted-foreground"
    >
      API docs
      <ExternalLinkIcon aria-hidden="true" />
      <span class="sr-only">(opens in a new tab)</span>
    </Button>
  </div>
</footer>
