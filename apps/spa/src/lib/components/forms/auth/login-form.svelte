<script lang="ts">
  import { useForm } from "effect-atom-svelte";
  import { authAtomKeys, loginAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import * as Field from "#lib/components/ui/field/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { LoginForm } from "./login-form.ts";

  // An id that matches between the server's HTML and the
  // browser.
  const id = $props.id();
  const form = useForm(LoginForm, {
    id,
    initialValues: {
      email: "",
      password: "",
    },
    submit: {
      atom: loginAtom,
      payload: (values) => ({ payload: values, reactivityKeys: authAtomKeys }),
    },
    mapError: (error) => ({ form: error.message }),
  });

  const email = form.field("email");
  const password = form.field("password");
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title class="text-xl text-center">Welcome back</Card.Title>
    <Card.Description class="text-center">
      Log in with your email and password
    </Card.Description>
  </Card.Header>
  <Card.Content>
    <!-- Each error line keeps its space while empty, so an
         error that shows as you leave a field doesn't move the
         button out from under your click. -->
    <form {...form.attrs}>
      <Field.Group class="gap-1">
        <Field.Field class="gap-1.5">
          <Field.Label for={email.id}>Email</Field.Label>
          <Input
            {...email.attrs}
            type="email"
            autocomplete="email"
            placeholder="m@example.com"
            bind:value={email.value}
          />
          <Field.Error class="min-h-5" id={email.errorId}>
            {email.error ?? ""}
          </Field.Error>
        </Field.Field>

        <Field.Field class="gap-1.5">
          <Field.Label for={password.id}>Password</Field.Label>
          <Input
            {...password.attrs}
            type="password"
            autocomplete="current-password"
            bind:value={password.value}
          />
          <Field.Error class="min-h-5" id={password.errorId}>
            {password.error ?? ""}
          </Field.Error>
        </Field.Field>

        <Field.Field>
          <!-- Off until every field passes the Schema, and while
               a submit is in flight. -->
          <Button type="submit" disabled={!form.valid || form.submitting}>
            {form.submitting ? "Logging in…" : "Log in"}
          </Button>
          {#if form.rootError}
            <Field.Error class="min-h-5 text-center">
              {form.rootError}
            </Field.Error>
          {/if}
        </Field.Field>

        <Field.Description class="pt-2 text-center">
          Don't have an account?
          <a href="/auth/register">Create one</a>
        </Field.Description>

        <Field.Description class="pt-4 text-center">
          <a href="/auth/forgot-password">Forgot your password?</a>
        </Field.Description>
      </Field.Group>
    </form>
  </Card.Content>
</Card.Root>
