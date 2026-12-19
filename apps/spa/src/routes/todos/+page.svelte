<script lang="ts">
  import { useAtomRefresh } from "effect-atom-svelte";
  import { todosAtom } from "#lib/atoms/todos-atom.ts";
  import TodoCreateForm from "#lib/components/todos/TodoCreateForm.svelte";
  import TodoList from "#lib/components/todos/TodoList.svelte";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import { Skeleton } from "#lib/components/ui/skeleton/index.js";

  const retry = useAtomRefresh(todosAtom);
</script>

<Card.Root class="mx-auto w-full max-w-2xl">
  <Card.Header>
    <Card.Title class="text-2xl">Todos</Card.Title>
    <Card.Description>
      Tick to complete, double-click or use the pencil to rename.
    </Card.Description>
  </Card.Header>

  <Card.Content class="gap-4 grid">
    <TodoCreateForm />

    <svelte:boundary>
      <TodoList />

      {#snippet pending()}
        <div class="gap-3 grid" data-branch="pending" aria-busy="true">
          <Skeleton class="w-32 h-4" />
          {#each [1, 2, 3] as row (row)}
            <div class="flex items-center gap-3">
              <Skeleton class="rounded-sm size-4" />
              <Skeleton class="flex-1 h-4" />
            </div>
          {/each}
        </div>
      {/snippet}

      {#snippet failed(error, reset)}
        <div class="justify-items-start gap-2 grid" data-branch="failed">
          <p class="text-destructive text-sm" data-testid="retry-failed">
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
