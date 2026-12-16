<script lang="ts">
  import { useAtomRefresh } from "effect-atom-svelte";
  import TodoCreateForm from "$lib/components/todos/TodoCreateForm.svelte";
  import TodoList from "$lib/components/todos/TodoList.svelte";
  import { Button } from "$lib/components/ui/button/index.js";
  import * as Card from "$lib/components/ui/card/index.js";
  import { Skeleton } from "$lib/components/ui/skeleton/index.js";
  import { todosAtom } from "$lib/todos";

  const retry = useAtomRefresh(todosAtom);
</script>

<Card.Root class="mx-auto w-full max-w-2xl">
  <Card.Header>
    <Card.Title class="text-2xl">Todos</Card.Title>
    <Card.Description>
      Tick to complete, double-click or use the pencil to rename.
    </Card.Description>
  </Card.Header>

  <Card.Content class="grid gap-4">
    <TodoCreateForm />

    <svelte:boundary>
      <TodoList />

      {#snippet pending()}
        <div class="grid gap-3" data-branch="pending" aria-busy="true">
          <Skeleton class="h-4 w-32" />
          {#each [1, 2, 3] as row (row)}
            <div class="flex items-center gap-3">
              <Skeleton class="size-4 rounded-sm" />
              <Skeleton class="h-4 flex-1" />
            </div>
          {/each}
        </div>
      {/snippet}

      {#snippet failed(error, reset)}
        <div class="grid justify-items-start gap-2" data-branch="failed">
          <p class="text-sm text-destructive" data-testid="retry-failed">
            Couldn't load todos: {error}
          </p>
          <Button
            variant="outline"
            onclick={() => {
              retry();
              reset();
            }}
          >
            Try again
          </Button>
        </div>
      {/snippet}
    </svelte:boundary>
  </Card.Content>
</Card.Root>
