"use client";
import { useActionState } from "react";
import { loginAction } from "./actions";

export default function Login() {
  const [state, action, pending] = useActionState(loginAction, null);
  return (
    <main className="mx-auto max-w-sm px-5 py-20">
      <meta name="robots" content="noindex,nofollow" />
      <h1 className="text-2xl font-bold">Admin login</h1>
      <form action={action} className="mt-6 space-y-3">
        <input name="email" type="email" required autoComplete="username" placeholder="Email" className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm" />
        <input name="password" type="password" required autoComplete="current-password" placeholder="Password" className="w-full rounded-xl border border-line bg-white px-3 py-2.5 text-sm" />
        {state?.error && <p className="text-sm text-brick">{state.error}</p>}
        <button disabled={pending} className="w-full rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-ink disabled:opacity-50">{pending ? "Signing in…" : "Sign in"}</button>
      </form>
    </main>
  );
}
