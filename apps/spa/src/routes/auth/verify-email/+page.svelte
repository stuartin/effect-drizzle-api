<script lang="ts">
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import { page } from "$app/state";

  const error = $derived(page.url.searchParams.get("error"));
</script>

<section class="w-full max-w-sm">
  <Card.Root>
    {#if error}
      <Card.Header>
        <Card.Title class="text-xl text-center">Link expired</Card.Title>
        <Card.Description class="text-center">
          This verification link is invalid or has expired
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <Button href="/todos" class="w-full">Continue</Button>
      </Card.Content>
    {:else}
      <Card.Header>
        <Card.Title class="text-xl text-center">Email verified</Card.Title>
        <Card.Description class="text-center">
          Thanks for confirming your email address
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <Button href="/todos" class="w-full">Continue</Button>
      </Card.Content>
    {/if}
  </Card.Root>
</section>
