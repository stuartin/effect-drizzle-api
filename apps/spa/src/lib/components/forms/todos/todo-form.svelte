<script lang="ts">
  import type { Todo } from "@repo/domain/todos";
  import { useForm } from "effect-atom-svelte";
  import { untrack } from "svelte";
  import { createTodosAtom, updateTodosAtom } from "#lib/atoms/todos-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Field from "#lib/components/ui/field/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { TodoForm } from "./todo-form.ts";

  type Props = { todo?: Todo; onSaved?: () => void };

  let { todo, onSaved }: Props = $props();

  const id = $props.id();
  const form = useForm(TodoForm, {
    id,
    initialValues: () => ({ title: todo?.title ?? "" }),
    submit: { atom: () => (todo ? updateTodosAtom(todo.id) : createTodosAtom) },
    // use untrack to bypass state_referenced_locally
    // only read todo on component create
    resetOnSuccess: untrack(() => todo === undefined),
  });

  const title = form.field("title");

  $effect(() => {
    if (form.submitResult._tag === "Success") onSaved?.();
  });
</script>

<form {...form.attrs}>
  <Field.Field class="gap-2">
    <Field.Label for={title.id}>{todo ? "Title" : "New todo"}</Field.Label>
    <div class="flex gap-2">
      <Input
        {...title.attrs}
        autocomplete="off"
        placeholder="What needs doing?"
        bind:value={title.value}
      />

      <Button type="submit" disabled={!form.valid || form.submitting}>
        {#if todo}
          {form.submitting ? "Saving…" : "Save"}
        {:else}
          {form.submitting ? "Adding…" : "Add"}
        {/if}
      </Button>
    </div>
    <Field.Error class="min-h-5" id={title.errorId}>
      {title.error ?? ""}
    </Field.Error>
  </Field.Field>
</form>
