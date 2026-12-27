import * as Effect from "effect/Effect";
import { BetterAuthApiError } from "../errors";

type AnyFn = (...args: Array<unknown>) => Promise<unknown>;

/** What every call resolves to before it becomes an Effect, on both sides. */
export type Result =
  | { data: unknown; error: null }
  | {
      data: null;
      error: {
        status: number;
        message?: string | undefined;
        code?: string | undefined;
      };
    };

/** Client results are `{ data, error }`; server results are the data itself. */
type Data<R> = R extends { data: infer D; error: null }
  ? D
  : R extends { error: object }
    ? never
    : R;

/** Flattens `Omit<…> & {…}` into plain objects for readable types. */
type Prettify<T> = T extends Date | ReadonlyArray<unknown> | AnyFn
  ? T
  : T extends object
    ? { [K in keyof T]: Prettify<T[K]> }
    : T;

/**
 * `T` with every promise-returning method turned into an Effect, nested
 * objects included. Works for both `auth.api` and a Better Auth client.
 */
export type EffectAuth<T> = {
  readonly [K in keyof T]: T[K] extends (...args: infer A) => Promise<infer R>
    ? (...args: A) => Effect.Effect<Prettify<Data<R>>, BetterAuthApiError>
    : EffectAuth<T[K]>;
};

/**
 * Follows property access down `target` and turns the final call into an
 * Effect: `data` succeeds, `error` fails with `BetterAuthApiError`. A
 * rejected promise (anything unexpected) is a defect.
 */
export const effectAuthProxy = (
  target: unknown,
  invoke: (
    fn: AnyFn,
    args: Array<unknown>,
    signal: AbortSignal,
  ) => Promise<Result>,
): unknown =>
  new Proxy(() => {}, {
    get: (_, key) =>
      // Never look like a thenable, or `yield*`/`await` will try to unwrap it.
      typeof key === "string" && key !== "then"
        ? effectAuthProxy((target as Record<string, unknown>)[key], invoke)
        : undefined,
    apply: (_, __, args) =>
      Effect.flatMap(
        Effect.promise((signal) => invoke(target as AnyFn, args, signal)),
        ({ data, error }) =>
          error
            ? Effect.fail(
                new BetterAuthApiError({
                  status: error.status,
                  code: error.code,
                  message: error.message ?? `Request failed (${error.status})`,
                }),
              )
            : Effect.succeed(data),
      ),
  });

/** Server: `auth.api.*` called in-process; a thrown `APIError` becomes `{ error }`. */
export const createEffectAuth = <Auth extends { api: object }>(auth: Auth) =>
  effectAuthProxy(auth.api, (fn, args) =>
    fn(...args).then(
      (data): Result => ({ data, error: null }),
      (error: unknown): Result => {
        if (!(error instanceof Error) || error.name !== "APIError") throw error;
        const { statusCode, body } = error as Error & {
          statusCode: number;
          body?: { message?: string; code?: string };
        };
        return {
          data: null,
          error: {
            status: statusCode,
            code: body?.code,
            message: body?.message,
          },
        };
      },
    ),
  ) as EffectAuth<Auth["api"]>;

/**
 * Client: calls go over HTTP through the Better Auth client, which already
 * resolves to `{ data, error }`. The signal aborts the request if the Effect
 * is interrupted.
 */
export const createEffectAuthClient = <Client extends object>(client: Client) =>
  effectAuthProxy(
    client,
    (fn, [input], signal) => fn(input, { signal }) as Promise<Result>,
  ) as EffectAuth<Client>;
