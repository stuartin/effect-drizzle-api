<script lang="ts">
  import { useAtomRefresh, useAtomSuspense } from "effect-atom-svelte";
  import { listTodosAtom } from "#lib/atoms/todos-atoms.ts";
  import TodoForm from "#lib/components/forms/todos/todo-form.svelte";
  import TodoItem from "#lib/components/todos/todo-item.svelte";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import * as Item from "#lib/components/ui/item/index.js";
  import { Skeleton } from "#lib/components/ui/skeleton/index.js";

  const todos = useAtomSuspense(listTodosAtom);
  const retry = useAtomRefresh(listTodosAtom);
</script>

<section class="gap-6 grid mx-auto w-full max-w-2xl">
  <header class="gap-1 grid">
    <h1 class="font-semibold text-3xl tracking-tight">Todos</h1>
    <p class="text-muted-foreground">Add, complete and tidy up your tasks.</p>
  </header>

  <Card.Root>
    <Card.Content class="gap-4 grid">
      <TodoForm />

      <svelte:boundary>
        {@const list = await todos.current}
        {#if list.length === 0}
          <p class="text-muted-foreground text-sm">No todos yet.</p>
        {:else}
          <Item.Group class="gap-2">
            {#each list as todo (todo.id)}
              <TodoItem {todo} />
            {/each}
          </Item.Group>
        {/if}

        {#snippet pending()}
          <div class="gap-2 grid" aria-busy="true">
            {#each [1, 2, 3] as row (row)}
              <Skeleton class="h-14" />
            {/each}
          </div>
        {/snippet}

        {#snippet failed(error, reset)}
          <div class="justify-items-start gap-2 grid">
            <p class="text-destructive text-sm">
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
</section>
