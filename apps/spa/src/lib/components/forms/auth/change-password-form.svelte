<script lang="ts">
  import { useForm } from "effect-atom-svelte";
  import { authAtomKeys, changePasswordAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import * as Field from "#lib/components/ui/field/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { ChangePasswordForm } from "./change-password-form.ts";

  const id = $props.id();
  const form = useForm(ChangePasswordForm, {
    id,
    initialValues: {
      current: "",
      password: { confirm: "", value: "" },
    },
    submit: {
      atom: changePasswordAtom,
      payload: ({ current, password: { value } }) => ({
        payload: {
          currentPassword: current,
          newPassword: value,
          revokeOtherSessions: true,
        },
        reactivityKeys: authAtomKeys,
      }),
    },
    mapError: (error) => ({ form: error.message }),
    resetOnSuccess: true,
  });

  const current = form.field("current");
  const password = form.field(["password", "value"]);
  const confirm = form.field(["password", "confirm"]);
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Change password</Card.Title>
  </Card.Header>
  <Card.Content>
    <form {...form.attrs}>
      <Field.Group class="gap-1">
        <Field.Field class="gap-1.5">
          <Field.Label for={current.id}>Current password</Field.Label>
          <Input
            {...current.attrs}
            type="password"
            autocomplete="current-password"
            bind:value={current.value}
          />
          <Field.Error class="min-h-5" id={current.errorId}>
            {current.error ?? ""}
          </Field.Error>
        </Field.Field>

        <Field.Field class="gap-1.5">
          <Field.Label for={password.id}>New password</Field.Label>
          <Input
            {...password.attrs}
            type="password"
            autocomplete="new-password"
            bind:value={password.value}
          />
          <Field.Error class="min-h-5" id={password.errorId}>
            {password.error ?? ""}
          </Field.Error>
        </Field.Field>

        <Field.Field class="gap-1.5">
          <Field.Label for={confirm.id}>Confirm new password</Field.Label>
          <Input
            {...confirm.attrs}
            type="password"
            autocomplete="new-password"
            bind:value={confirm.value}
          />
          <Field.Error class="min-h-5" id={confirm.errorId}>
            {confirm.error ?? ""}
          </Field.Error>
        </Field.Field>

        <Field.Field orientation="horizontal">
          <Button type="submit" disabled={!form.valid || form.submitting}>
            {form.submitting ? "Saving…" : "Change password"}
          </Button>
          {#if form.submitResult._tag === "Success"}
            <Field.Description>Password changed.</Field.Description>
          {/if}
        </Field.Field>
        {#if form.rootError}
          <Field.Error class="min-h-5">{form.rootError}</Field.Error>
        {/if}
      </Field.Group>
    </form>
  </Card.Content>
</Card.Root>
