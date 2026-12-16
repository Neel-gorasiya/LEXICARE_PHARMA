"use client";

import { useActionState, useTransition, type FormEvent } from "react";
import { CircleAlert } from "lucide-react";
import { buttonClass } from "@/components/ui";
import { login } from "./actions";

export function LoginForm() {
  const [error, action, isPending] = useActionState(login, null);
  const [starting, start] = useTransition();
  const pending = isPending || starting;
  // Submit by hand so a failed attempt keeps the email typed in (a form action resets the fields).
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    start(() => action(data));
  };
  return (
    <form onSubmit={submit} className="mt-7 space-y-5">
      <div>
        <label htmlFor="email" className="mb-1.5 block font-display font-semibold text-ink">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" spellCheck={false} className="field" />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block font-display font-semibold text-ink">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="field" />
      </div>
      {error && (
        <p role="alert" className="flex gap-2 text-[0.9375rem] text-red">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${buttonClass()} w-full disabled:opacity-60`}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
