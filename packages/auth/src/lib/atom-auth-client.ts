import * as Context from "effect/Context";
import type * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as AsyncResult from "effect/reactivity/AsyncResult";
import * as Atom from "effect/reactivity/Atom";
import * as Reactivity from "effect/reactivity/Reactivity";
import { createEffectAuthClient, type EffectAuth } from "./auth-proxy";

/** Dotted paths to every endpoint: `"getSession" | "signIn.email" | ...`. */
type Paths<T, Prefix extends string = ""> = {
  [K in keyof T & string]: K extends `$${string}` | `use${string}`
    ? never // client internals ($fetch, $store, ...) and nanostores hooks
    : T[K] extends (...args: never) => Effect.Effect<unknown, unknown>
      ? `${Prefix}${K}`
      : T[K] extends object
        ? Paths<T[K], `${Prefix}${K}.`>
        : never;
}[keyof T & string];

/** The value at a dotted path. */
type At<T, P extends string> = P extends `${infer Head}.${infer Rest}`
  ? Head extends keyof T
    ? At<T[Head], Rest>
    : never
  : P extends keyof T
    ? T[P]
    : never;

/** Input, success and error of the endpoint at path `P`. */
type Endpoint<Client, P extends string> =
  At<EffectAuth<Client>, P> extends (input: infer I) => infer R
    ? { input: I; success: Effect.Success<R>; error: Effect.Error<R> }
    : never;

/** `{ payload, reactivityKeys }`; `payload` is optional when the input is. */
type Request<I> = (undefined extends I
  ? { readonly payload?: I }
  : { readonly payload: I }) & {
  readonly reactivityKeys?: Reactivity.KeysInput | undefined;
};

/**
 * A Better Auth client as an atom service, shaped like `AtomHttpApi`:
 * `yield* Self` gives the effectified client. Queries take `reactivityKeys`
 * as an option; mutations take them with each call.
 */
export interface AtomAuthClient<Self, Id extends string, Client>
  extends Context.Service<Self, EffectAuth<Client>> {
  new (_: never): Context.ServiceClass.Shape<Id, EffectAuth<Client>>;

  readonly runtime: Atom.AtomRuntime<Self>;

  readonly query: <const P extends Paths<EffectAuth<Client>>>(
    path: P,
    ...request: undefined extends Endpoint<Client, P>["input"]
      ? [request?: Request<Endpoint<Client, P>["input"]>]
      : [request: Request<Endpoint<Client, P>["input"]>]
  ) => Atom.Atom<
    AsyncResult.AsyncResult<
      Endpoint<Client, P>["success"],
      Endpoint<Client, P>["error"]
    >
  >;

  readonly mutation: <const P extends Paths<EffectAuth<Client>>>(
    path: P,
  ) => Atom.AtomResultFn<
    Request<Endpoint<Client, P>["input"]>,
    Endpoint<Client, P>["success"],
    Endpoint<Client, P>["error"]
  >;
}

/**
 * @example
 * export class AuthClient extends AtomAuthClient.Service<AuthClient>()(
 *   "@repo/spa/AuthClient",
 *   { client: () => createAuthClient({ basePath: "/api/v1/auth" }) },
 * ) {}
 *
 * const session = AuthClient.query("getSession", { reactivityKeys: ["session"] });
 * const signIn = AuthClient.mutation("signIn.email");
 * // signIn({ payload: { email, password }, reactivityKeys: ["session"] })
 */
export const Service =
  <Self>() =>
  <const Id extends string, Client extends object>(
    id: Id,
    options: {
      /** Builds the Better Auth client, when the runtime first needs it. */
      readonly client: () => Client;
    },
  ): AtomAuthClient<Self, Id, Client> => {
    const service = Context.Service<Self, EffectAuth<Client>>()(id);
    const runtime = Atom.runtime(
      Layer.sync(service, () => createEffectAuthClient(options.client())),
    );

    /** Call the endpoint at `path`, refreshing `reactivityKeys` afterwards. */
    const call = (path: string, request: Request<unknown> = {}) => {
      const effect = service.use((auth) => {
        const endpoint = path
          .split(".")
          .reduce<unknown>(
            (node, key) => (node as Record<string, unknown>)[key],
            auth,
          ) as (input: unknown) => Effect.Effect<unknown, unknown>;
        return endpoint(request.payload);
      });
      return request.reactivityKeys
        ? Reactivity.mutation(effect, request.reactivityKeys)
        : effect;
    };

    const queryFamily = Atom.family(
      ({
        path,
        payload,
        reactivityKeys,
      }: Request<unknown> & { path: string }) => {
        const atom = runtime.atom(call(path, { payload }));
        return reactivityKeys
          ? runtime.factory.withReactivity(reactivityKeys)(atom)
          : atom;
      },
    );

    const mutationFamily = Atom.family((path: string) =>
      runtime.fn<Request<unknown> | undefined>()((request) =>
        call(path, request),
      ),
    );

    // Typed by `AtomAuthClient`; the dotted-path generics can't be checked here.
    return Object.assign(service, {
      runtime,
      query: (path: string, request?: Request<unknown>) =>
        queryFamily({ path, ...request }),
      mutation: mutationFamily,
    }) as unknown as AtomAuthClient<Self, Id, Client>;
  };
