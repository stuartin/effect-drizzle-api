<script lang="ts">
  import { useForm } from "effect-atom-svelte";
  import { resetPasswordAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import * as Field from "#lib/components/ui/field/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { ResetPasswordForm } from "./reset-password-form.ts";

  type Props = { token: string };

  let { token }: Props = $props();

  const id = $props.id();
  const form = useForm(ResetPasswordForm, {
    id,
    initialValues: { password: { confirm: "", value: "" } },
    submit: {
      atom: resetPasswordAtom,
      payload: ({ password: { value } }) => ({
        payload: { newPassword: value, token },
      }),
    },
    mapError: (error) => ({ form: error.message }),
  });

  const password = form.field(["password", "value"]);
  const confirm = form.field(["password", "confirm"]);
</script>

<Card.Root class="w-full max-w-sm">
  {#if form.submitResult._tag === "Success"}
    <Card.Header>
      <Card.Title class="text-xl text-center">Password updated</Card.Title>
      <Card.Description class="text-center">
        You can now log in with your new password
      </Card.Description>
    </Card.Header>
    <Card.Content>
      <Button href="/auth/login" class="w-full">Log in</Button>
    </Card.Content>
  {:else}
    <Card.Header>
      <Card.Title class="text-xl text-center">Choose a new password</Card.Title>
      <Card.Description class="text-center">
        You'll be logged out on all your devices
      </Card.Description>
    </Card.Header>
    <Card.Content>
      <form {...form.attrs}>
        <Field.Group class="gap-1">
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
            <Field.Label for={confirm.id}>Confirm password</Field.Label>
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

          <Field.Field>
            <Button type="submit" disabled={!form.valid || form.submitting}>
              {form.submitting ? "Saving…" : "Reset password"}
            </Button>
            {#if form.rootError}
              <Field.Error class="min-h-5 text-center">
                {form.rootError}
              </Field.Error>
            {/if}
          </Field.Field>
        </Field.Group>
      </form>
    </Card.Content>
  {/if}
</Card.Root>
