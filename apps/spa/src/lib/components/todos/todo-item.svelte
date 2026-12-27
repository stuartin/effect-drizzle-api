<script lang="ts">
  import CircleIcon from "@lucide/svelte/icons/circle";
  import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
  import PencilIcon from "@lucide/svelte/icons/pencil";
  import Trash2Icon from "@lucide/svelte/icons/trash-2";
  import XIcon from "@lucide/svelte/icons/x";
  import type { Todo } from "@repo/domain/todos";
  import { useAtom } from "effect-atom-svelte";
  import { deleteTodosAtom, updateTodosAtom } from "#lib/atoms/todos-atoms.ts";
  import TodoForm from "#lib/components/forms/todos/todo-form.svelte";
  import * as AlertDialog from "#lib/components/ui/alert-dialog/index.js";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Item from "#lib/components/ui/item/index.js";

  type Props = { todo: Todo };

  let { todo }: Props = $props();

  const updateTodo = useAtom(() => updateTodosAtom(todo.id));
  const deleteTodo = useAtom(() => deleteTodosAtom(todo.id));
  const disabled = $derived(
    updateTodo.current.waiting || deleteTodo.current.waiting,
  );

  let isDeleteDialogOpen = $state(false);
  let isEditing = $state(false);
</script>

<Item.Root variant="outline" size="sm">
  <Item.Content>
    {#if isEditing}
      <TodoForm {todo} onSaved={() => (isEditing = false)} />
    {:else}
      <Item.Title
        class={todo.completed ? "line-through text-muted-foreground" : ""}
      >
        {todo.title}
      </Item.Title>
      <Item.Description>
        {todo.completed ? "Completed" : "To do"} · added
        {todo.createdAt.toLocaleDateString()}
      </Item.Description>
    {/if}
  </Item.Content>

  <Item.Actions>
    {#if isEditing}
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Cancel editing"
        onclick={() => (isEditing = false)}
      >
        <XIcon />
      </Button>
    {:else}
      <Button
        variant="ghost"
        size="icon-sm"
        aria-label="Edit todo"
        {disabled}
        onclick={() => (isEditing = true)}
      >
        <PencilIcon />
      </Button>

      <Button
        variant="ghost"
        size="icon-sm"
        aria-label={todo.completed ? "Mark as not done" : "Mark as done"}
        aria-pressed={todo.completed}
        {disabled}
        onclick={() =>
          (updateTodo.current = { completed: !todo.completed })}
      >
        {#if todo.completed}
          <CircleCheckIcon class="text-primary" />
        {:else}
          <CircleIcon />
        {/if}
      </Button>

      <AlertDialog.Root bind:open={isDeleteDialogOpen}>
        <AlertDialog.Trigger>
          {#snippet child({ props })}
            <Button
              {...props}
              variant="ghost"
              size="icon-sm"
              aria-label="Delete todo"
            >
              <Trash2Icon />
            </Button>
          {/snippet}
        </AlertDialog.Trigger>
        <AlertDialog.Content>
          <AlertDialog.Header>
            <AlertDialog.Title>Delete this todo?</AlertDialog.Title>
            <AlertDialog.Description>
              "{todo.title}" will be deleted. This can't be undone.
            </AlertDialog.Description>
          </AlertDialog.Header>
          <AlertDialog.Footer>
            <AlertDialog.Cancel {disabled}>Cancel</AlertDialog.Cancel>
            <AlertDialog.Action
              variant="destructive"
              {disabled}
              onclick={() => {
                deleteTodo.current = undefined;
                isDeleteDialogOpen = false;
              }}
            >
              {deleteTodo.current.waiting ? "Deleting…" : "Delete"}
            </AlertDialog.Action>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog.Root>
    {/if}
  </Item.Actions>
</Item.Root>
