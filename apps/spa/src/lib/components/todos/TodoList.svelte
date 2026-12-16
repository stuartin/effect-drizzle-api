<script lang="ts">
  import { useAtomSuspense } from "effect-atom-svelte";
  import { todosAtom } from "$lib/todos";
  import TodoItem from "./TodoItem.svelte";

  // Awaited here so the parent <svelte:boundary> shows its pending/failed snippets.
  const result = useAtomSuspense(todosAtom);
  const todos = $derived(await result.current);
  const remaining = $derived(todos.filter((todo) => !todo.completed).length);
</script>

{#if todos.length === 0}
  <p class="py-6 text-center text-sm text-muted-foreground">
    Nothing to do yet. Add your first todo above.
  </p>
{:else}
  <p class="text-sm text-muted-foreground" data-testid="todos-remaining">
    {remaining} of {todos.length} remaining
  </p>
  <ul class="divide-y" data-testid="http-todos">
    {#each todos as todo (todo.id)}
      <TodoItem {todo} />
    {/each}
  </ul>
{/if}
