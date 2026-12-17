"use client";
import { useActionState } from "react";
import { loginAction } from "./actions";
import { SubmitButton } from "../outreach/Buttons";

const field = "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-sm transition-shadow focus:border-brand focus:shadow-[0_0_0_3px_rgba(21,96,232,0.12)] focus:outline-none";

export default function Login() {
  const [state, action] = useActionState(loginAction, null);
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-b from-mint to-paper px-5">
      <meta name="robots" content="noindex,nofollow" />
      <div className="w-full max-w-sm rounded-3xl border-2 border-t-8 border-brand/60 bg-white p-7 shadow-[0_10px_40px_rgba(10,20,48,0.08)]">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-sky text-base font-extrabold text-white shadow-sm">OT</span>
        <h1 className="mt-4 text-2xl font-bold tracking-tight">Admin login</h1>
        <p className="mt-1 text-sm text-ink/60">Sales dashboard. Team members only.</p>
        <form action={action} className="mt-6 space-y-3">
          <input name="email" type="email" required autoComplete="username" placeholder="Email" className={field} />
          <input name="password" type="password" required autoComplete="current-password" placeholder="Password" className={field} />
          {state?.error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-brick">{state.error}</p>}
          <SubmitButton variant="primary" size="md" className="w-full" pendingText="Signing in…" doneText="Welcome">Sign in</SubmitButton>
        </form>
      </div>
    </main>
  );
}
