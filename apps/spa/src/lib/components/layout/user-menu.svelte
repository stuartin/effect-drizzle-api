<script lang="ts">
  import LogOutIcon from "@lucide/svelte/icons/log-out";
  import UserIcon from "@lucide/svelte/icons/user";
  import { Cause, Exit } from "effect";
  import { useAtomRefresh, useAtomSet } from "effect-atom-svelte";
  import { toast } from "svelte-sonner";
  import { logoutAtom, sessionAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as DropdownMenu from "#lib/components/ui/dropdown-menu/index.js";
  import { goto } from "$app/navigation";
  import UserAvatar from "./user-avatar.svelte";

  type Props = {
    user: { name: string; email: string; image?: string | null | undefined };
  };

  let { user }: Props = $props();

  const signOut = useAtomSet(logoutAtom);
  const refreshSession = useAtomRefresh(sessionAtom);
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button
        {...props}
        variant="ghost"
        size="icon"
        class="rounded-full"
        aria-label="Open user menu"
      >
        <UserAvatar name={user.name} image={user.image} class="size-8" />
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="end" class="w-56">
    <DropdownMenu.Label class="font-normal">
      <div class="grid">
        <span class="font-medium text-sm truncate">{user.name}</span>
        <span class="text-muted-foreground text-xs truncate">{user.email}</span>
      </div>
    </DropdownMenu.Label>
    <DropdownMenu.Separator />
    <DropdownMenu.Item onSelect={() => goto("/profile")}>
      <UserIcon />
      Profile
    </DropdownMenu.Item>
    <DropdownMenu.Separator />
    <DropdownMenu.Item
      variant="destructive"
      onSelect={() =>
        signOut({
          payload: {
            fetchOptions: {
              onSuccess: async () => {
                refreshSession();
                await goto("/");
              },
            },
          },
        })}
    >
      <LogOutIcon />
      Sign out
    </DropdownMenu.Item>
  </DropdownMenu.Content>
</DropdownMenu.Root>
