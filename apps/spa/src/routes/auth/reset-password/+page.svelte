<script lang="ts">
  import ResetPasswordForm from "#lib/components/forms/auth/reset-password-form.svelte";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import { page } from "$app/state";

  // The emailed link goes to the server, which checks the token and redirects
  // here with `?token=...`, or `?error=INVALID_TOKEN` if it's bad or expired.
  const token = $derived(page.url.searchParams.get("token"));
  const error = $derived(page.url.searchParams.get("error"));
</script>

<section class="w-full max-w-sm">
  {#if token && !error}
    {#key token}
      <ResetPasswordForm {token} />
    {/key}
  {:else}
    <Card.Root>
      <Card.Header>
        <Card.Title class="text-xl text-center">Link expired</Card.Title>
        <Card.Description class="text-center">
          This reset link is invalid or has already been used
        </Card.Description>
      </Card.Header>
      <Card.Content>
        <Button href="/auth/forgot-password" class="w-full">
          Request a new link
        </Button>
      </Card.Content>
    </Card.Root>
  {/if}
</section>
