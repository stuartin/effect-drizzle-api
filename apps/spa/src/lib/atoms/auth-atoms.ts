import { Atom } from "effect-atom-svelte";
import { AuthClient } from "#lib/api.ts";

export const authAtomKeys = { auth: [] };

export const sessionAtom = AuthClient.query("getSession", {
  reactivityKeys: authAtomKeys,
}).pipe(Atom.keepAlive);

export const loginAtom = AuthClient.mutation("signIn.email");

export const registerAtom = AuthClient.mutation("signUp.email");

export const logoutAtom = AuthClient.mutation("signOut");

export const requestPasswordResetAtom = AuthClient.mutation(
  "requestPasswordReset",
);

export const resetPasswordAtom = AuthClient.mutation("resetPassword");

export const changePasswordAtom = AuthClient.mutation("changePassword");
