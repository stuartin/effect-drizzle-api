import { Effect } from "effect";
import { toast } from "svelte-sonner";

/**
 * Shows a failure as an error toast with the error's message, then fails as
 * before. Pipe a mutation's effect through it:
 * `.pipe(toastOnError("Couldn't update the todo"))`.
 */
export const toastOnError =
  (title: string) =>
  <A, E extends { readonly message: string }, R>(
    self: Effect.Effect<A, E, R>,
  ) =>
    self.pipe(
      Effect.tapError((error) =>
        Effect.sync(() => toast.error(title, { description: error.message })),
      ),
    );
