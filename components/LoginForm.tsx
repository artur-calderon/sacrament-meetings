"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions";

interface LoginFormProps {
  redirectTo: string;
}

const inputClass = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-200";

export default function LoginForm({ redirectTo }: LoginFormProps) {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-slate-800">Email</label>
        <input id="email" type="email" name="email" required className={inputClass} />
      </div>
      <div>
        <label htmlFor="password" className="block text-sm font-semibold text-slate-800">Password</label>
        <input id="password" type="password" name="password" minLength={6} required className={inputClass} />
      </div>
      <input type="hidden" name="redirectTo" value={redirectTo} />
      <button
        type="submit"
        aria-disabled={isPending}
        disabled={isPending}
        className="w-full rounded-lg bg-blue-700 px-4 py-2 font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
      >
        {isPending ? "Signing in..." : "Sign in"}
      </button>
      <div aria-live="polite" aria-atomic="true">
        {errorMessage && <p role="alert" className="text-sm text-red-700">{errorMessage}</p>}
      </div>
    </form>
  );
}
