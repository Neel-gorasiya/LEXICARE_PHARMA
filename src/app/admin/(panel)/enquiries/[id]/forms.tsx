"use client";

import { useActionState, useRef, useTransition } from "react";
import { CircleAlert } from "lucide-react";
import { buttonClass } from "@/components/ui";
import { addNote } from "../actions";

/** Saves as soon as a new status is picked. */
export function StatusSelect({ action, status, options }: { action: (f: FormData) => Promise<void>; status: string; options: Record<string, string> }) {
  const [pending, start] = useTransition();
  return (
    <form action={action}>
      <label htmlFor="status" className="sr-only">Enquiry status</label>
      <select
        id="status"
        name="status"
        defaultValue={status}
        disabled={pending}
        onChange={(e) => {
          const data = new FormData(e.currentTarget.form!);
          start(() => action(data));
        }}
        className="field disabled:opacity-60"
      >
        {Object.entries(options).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <noscript><button className={`${buttonClass("outline")} mt-3`}>Save status</button></noscript>
      <p aria-live="polite" className="mt-2 min-h-5 text-[0.875rem]">{pending ? "Saving…" : ""}</p>
    </form>
  );
}

export function NoteForm({ id }: { id: number }) {
  const form = useRef<HTMLFormElement>(null);
  const [error, action, pending] = useActionState(async (prev: string | null, data: FormData) => {
    const result = await addNote(id, prev, data);
    if (!result) form.current?.reset();
    return result;
  }, null);
  return (
    <form ref={form} action={action}>
      <label htmlFor="note" className="sr-only">New note</label>
      <textarea id="note" name="note" rows={3} placeholder="Called the customer, sent the price list…" className="field" />
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] text-red">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
      <button type="submit" disabled={pending} className={`${buttonClass()} mt-3 w-full disabled:opacity-60`}>
        {pending ? "Adding…" : "Add note"}
      </button>
    </form>
  );
}
