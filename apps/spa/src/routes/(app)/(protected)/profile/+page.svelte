<script lang="ts">
  import { useAtomSuspense } from "effect-atom-svelte";
  import { sessionAtom } from "#lib/atoms/auth-atoms.ts";
  import ChangePasswordForm from "#lib/components/forms/auth/change-password-form.svelte";
  import UserAvatar from "#lib/components/layout/user-avatar.svelte";
  import * as Card from "#lib/components/ui/card/index.js";

  const session = useAtomSuspense(sessionAtom);
  const user = $derived((await session.current)?.user);
</script>

<section class="gap-6 grid mx-auto w-full max-w-2xl">
  <h1 class="font-semibold text-3xl tracking-tight">Profile</h1>
  {#if user}
    <Card.Root>
      <Card.Header class="flex items-center gap-4">
        <UserAvatar name={user.name} image={user.image} class="size-16" />
        <div class="grid">
          <Card.Title class="text-xl">{user.name}</Card.Title>
          <Card.Description>{user.email}</Card.Description>
        </div>
      </Card.Header>
      <Card.Content>
        <dl class="gap-x-6 gap-y-2 grid grid-cols-[auto_1fr] text-sm">
          <dt class="text-muted-foreground">Email verified</dt>
          <dd>{user.emailVerified ? "Yes" : "No"}</dd>
          <dt class="text-muted-foreground">Member since</dt>
          <dd>{new Date(user.createdAt).toLocaleDateString()}</dd>
        </dl>
      </Card.Content>
    </Card.Root>

    <ChangePasswordForm />
  {/if}
</section>
