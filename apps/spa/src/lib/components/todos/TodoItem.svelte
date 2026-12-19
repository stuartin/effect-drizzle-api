<script lang="ts">
  import CheckIcon from "@lucide/svelte/icons/check";
  import PencilIcon from "@lucide/svelte/icons/pencil";
  import Trash2Icon from "@lucide/svelte/icons/trash-2";
  import XIcon from "@lucide/svelte/icons/x";
  import type { Todo } from "@repo/domain/todos";
  import { Exit } from "effect";
  import { useAtomSet } from "effect-atom-svelte";
  import {
    deleteTodoAtom,
    describeFailure,
    updateTodoAtom,
  } from "#lib/atoms/todos-atom.ts";
  import * as AlertDialog from "#lib/components/ui/alert-dialog/index.js";
  import { Button } from "#lib/components/ui/button/index.js";
  import { Checkbox } from "#lib/components/ui/checkbox/index.js";
  import { Input } from "#lib/components/ui/input/index.js";

  let { todo }: { todo: Todo } = $props();

  const update = useAtomSet(() => updateTodoAtom(todo.id), {
    mode: "promiseExit",
  });
  const remove = useAtomSet(() => deleteTodoAtom(todo.id), {
    mode: "promiseExit",
  });

  let editing = $state(false);
  let draft = $state("");
  let pending = $state(false);
  let error = $state<string>();
  let confirmOpen = $state(false);

  const checkboxId = $derived(`todo-${todo.id}`);
  const canSave = $derived(draft.trim().length > 0 && !pending);

  /** Runs a call, tracks its pending state and keeps its error message. */
  async function run(call: Promise<Exit.Exit<unknown, unknown>>) {
    pending = true;
    error = undefined;
    const exit = await call;
    pending = false;
    if (Exit.isFailure(exit)) error = describeFailure(exit.cause);
    return Exit.isSuccess(exit);
  }

  function startEditing() {
    draft = todo.title;
    error = undefined;
    editing = true;
  }

  async function save() {
    if (!canSave) return;
    const title = draft.trim();
    if (title === todo.title || (await run(update({ title })))) {
      editing = false;
    }
  }

  function onkeydown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      event.preventDefault();
      void save();
    } else if (event.key === "Escape") {
      editing = false;
    }
  }

  // Svelte attachment: focus the title input when edit mode opens.
  const focusOnMount = (node: HTMLElement) => node.focus();
</script>

<li class="group gap-1 grid py-2">
  <div class="flex items-center gap-3 min-h-9">
    <Checkbox
      id={checkboxId}
      checked={todo.completed}
      disabled={pending || editing}
      onCheckedChange={(completed) => run(update({ completed }))}
      aria-label={todo.completed ? "Mark as not done" : "Mark as done"}
    />

    {#if editing}
      <Input
        class="flex-1 h-8"
        bind:value={draft}
        {onkeydown}
        disabled={pending}
        aria-label="Todo title"
        {@attach focusOnMount}
      />
      <Button
        size="icon-sm"
        onclick={save}
        disabled={!canSave}
        aria-label="Save"
      >
        <CheckIcon />
      </Button>
      <Button
        size="icon-sm"
        variant="ghost"
        onclick={() => (editing = false)}
        disabled={pending}
        aria-label="Cancel editing"
      >
        <XIcon />
      </Button>
    {:else}
      <label
        for={checkboxId}
        class={[
          "flex-1 cursor-pointer text-sm wrap-break-word",
          todo.completed && "text-muted-foreground line-through",
        ]}
        ondblclick={startEditing}
      >
        {todo.title || "Untitled"}
      </label>

      <div
        class="flex gap-1 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 transition-opacity"
      >
        <Button
          size="icon-sm"
          variant="ghost"
          onclick={startEditing}
          disabled={pending}
          aria-label="Edit"
        >
          <PencilIcon />
        </Button>

        <AlertDialog.Root bind:open={confirmOpen}>
          <AlertDialog.Trigger>
            {#snippet child({ props })}
              <Button
                {...props}
                size="icon-sm"
                variant="ghost"
                class="hover:text-destructive"
                disabled={pending}
                aria-label="Delete"
              >
                <Trash2Icon />
              </Button>
            {/snippet}
          </AlertDialog.Trigger>
          <AlertDialog.Content>
            <AlertDialog.Header>
              <AlertDialog.Title>Delete this todo?</AlertDialog.Title>
              <AlertDialog.Description>
                “{todo.title || "Untitled"}” will be permanently deleted.
              </AlertDialog.Description>
            </AlertDialog.Header>
            <AlertDialog.Footer>
              <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
              <AlertDialog.Action
                variant="destructive"
                onclick={() => {
                  confirmOpen = false;
                  void run(remove(undefined));
                }}
              >
                Delete
              </AlertDialog.Action>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </AlertDialog.Root>
      </div>
    {/if}
  </div>

  {#if error}
    <p class="pl-7 text-destructive text-sm" role="alert">{error}</p>
  {/if}
</li>
