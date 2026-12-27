<script lang="ts">
  import * as Avatar from "#lib/components/ui/avatar/index.js";

  type Props = {
    name: string;
    image?: string | null | undefined;
    class?: string;
  };

  let { name, image, class: className }: Props = $props();

  // Up to two initials from the name, e.g. "Ada Lovelace" -> "AL".
  const initials = $derived(
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "?",
  );
</script>

<Avatar.Root class={className}>
  {#if image}
    <Avatar.Image src={image} alt={name} />
  {/if}
  <Avatar.Fallback>{initials}</Avatar.Fallback>
</Avatar.Root>
