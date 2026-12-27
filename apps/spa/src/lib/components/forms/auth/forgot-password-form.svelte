<script lang="ts">
  import { useForm } from "effect-atom-svelte";
  import { requestPasswordResetAtom } from "#lib/atoms/auth-atoms.ts";
  import { Button } from "#lib/components/ui/button/index.js";
  import * as Card from "#lib/components/ui/card/index.js";
  import * as Field from "#lib/components/ui/field/index.js";
  import { Input } from "#lib/components/ui/input/index.js";
  import { ForgotPasswordForm } from "./forgot-password-form.ts";

  const id = $props.id();
  const form = useForm(ForgotPasswordForm, {
    id,
    initialValues: { email: "" },
    submit: {
      atom: requestPasswordResetAtom,
      // The emailed link checks the token, then sends the user here.
      payload: ({ email }) => ({
        payload: { email, redirectTo: "/auth/reset-password" },
      }),
    },
    mapError: (error) => ({ form: error.message }),
  });

  const email = form.field("email");
</script>

<Card.Root class="w-full max-w-sm">
  {#if form.submitResult._tag === "Success"}
    <Card.Header>
      <Card.Title class="text-xl text-center">Check your email</Card.Title>
      <Card.Description class="text-center">
        If an account exists for {email.value}, we've sent a link to reset its
        password.
      </Card.Description>
    </Card.Header>
    <Card.Content>
      <Button href="/auth/login" variant="outline" class="w-full">
        Back to login
      </Button>
    </Card.Content>
  {:else}
    <Card.Header>
      <Card.Title class="text-xl text-center">Forgot your password?</Card.Title>
      <Card.Description class="text-center">
        Enter your email and we'll send you a reset link
      </Card.Description>
    </Card.Header>
    <Card.Content>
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

          <Field.Field>
            <Button type="submit" disabled={!form.valid || form.submitting}>
              {form.submitting ? "Sending…" : "Send reset link"}
            </Button>
            {#if form.rootError}
              <Field.Error class="min-h-5 text-center">
                {form.rootError}
              </Field.Error>
            {/if}
          </Field.Field>

          <Field.Description class="mt-2 text-center">
            Remembered it? <a href="/auth/login">Log in</a>
          </Field.Description>
        </Field.Group>
      </form>
    </Card.Content>
  {/if}
</Card.Root>
