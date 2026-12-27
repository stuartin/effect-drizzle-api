<script lang="ts">
  import { useForm } from "effect-atom-svelte";
  import { authAtomKeys, registerAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import { Checkbox } from "#lib/components/ui/checkbox/index.js";
  import * as Field from "#lib/components/ui/field/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { RegisterForm } from "./register-form.ts";

  // An id that matches between the server's HTML and the
  // browser.
  const id = $props.id();
  const form = useForm(RegisterForm, {
    id,
    initialValues: {
      name: "",
      email: "",
      password: { confirm: "", value: "" },
      terms: false,
    },
    submit: {
      atom: registerAtom,
      payload: ({ name, email, password: { value: password } }) => ({
        payload: { name, email, password, callbackURL: "/auth/verify-email" },
        reactivityKeys: authAtomKeys,
      }),
    },
    mapError: (error) => ({ form: error.message }),
  });

  const name = form.field("name");
  const email = form.field("email");
  const password = form.field(["password", "value"]);
  const confirm = form.field(["password", "confirm"]);
  const terms = form.field("terms");
</script>

<Card.Root class="w-full max-w-sm">
  <Card.Header>
    <Card.Title class="text-xl text-center">Create an account</Card.Title>
    <Card.Description class="text-center">
      Enter your details to get started
    </Card.Description>
  </Card.Header>
  <Card.Content>
    <!-- Each error line keeps its space while empty, so an
         error that shows as you leave a field doesn't move the
         button out from under your click. -->
    <form {...form.attrs}>
      <Field.Group class="gap-1">
        <Field.Field class="gap-1.5">
          <Field.Label for={name.id}>Name</Field.Label>
          <Input {...name.attrs} autocomplete="name" bind:value={name.value} />
          <Field.Error class="min-h-5" id={name.errorId}>
            {name.error ?? ""}
          </Field.Error>
        </Field.Field>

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

        <Field.Field class="gap-1.5">
          <div class="flex items-center gap-2">
            <Checkbox {...terms.attrs} bind:checked={terms.value} />
            <Field.Label for={terms.id} class="font-normal">
              I agree to the terms
            </Field.Label>
          </div>
          <Field.Error class="min-h-5" id={terms.errorId}>
            {terms.error ?? ""}
          </Field.Error>
        </Field.Field>

        <Field.Field>
          <!-- Off until every field passes the Schema, and while
               a submit is in flight. -->
          <Button type="submit" disabled={!form.valid || form.submitting}>
            {form.submitting ? "Creating account…" : "Create account"}
          </Button>
          {#if form.rootError}
            <Field.Error class="min-h-5 text-center">
              {form.rootError}
            </Field.Error>
          {/if}
        </Field.Field>
        <Field.Description class="mt-2 text-center">
          Already have an account?
          <a href="/auth/login">Log in</a>
        </Field.Description>
      </Field.Group>
    </form>
  </Card.Content>
</Card.Root>
