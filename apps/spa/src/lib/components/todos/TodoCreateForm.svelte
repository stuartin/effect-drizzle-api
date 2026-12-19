<script lang="ts">
  import PlusIcon from "@lucide/svelte/icons/plus";
  import { Exit } from "effect";
  import { useAtomSet } from "effect-atom-svelte";
  import { createTodoAtom, describeFailure } from "#lib/atoms/todos-atom.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { Label } from "#lib/components/ui/label/index.js";

  const create = useAtomSet(createTodoAtom, { mode: "promiseExit" });

  let title = $state("");
  let pending = $state(false);
  let error = $state<string>();

  const canSubmit = $derived(title.trim().length > 0 && !pending);

  async function onsubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!canSubmit) return;

    pending = true;
    error = undefined;
    const exit = await create({ title: title.trim() });
    pending = false;

    if (Exit.isSuccess(exit)) {
      title = "";
    } else {
      error = describeFailure(exit.cause);
    }
  }
</script>

<form class="gap-2 grid" {onsubmit}>
  <Label for="new-todo" class="sr-only">New todo</Label>
  <div class="flex gap-2">
    <Input
      id="new-todo"
      placeholder="What needs doing?"
      autocomplete="off"
      bind:value={title}
      disabled={pending}
      aria-invalid={error ? true : undefined}
    />
    <Button type="submit" disabled={!canSubmit}>
      <PlusIcon data-icon="inline-start" />
      Add
    </Button>
  </div>
  {#if error}
    <p class="text-destructive text-sm" role="alert">{error}</p>
  {/if}
</form>
