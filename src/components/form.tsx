"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
export type Errors = Record<string, string>;

function messageFor(el: Control) {
  const v = el.validity;
  if (v.valueMissing) return el.dataset.required ?? "Fill in this field.";
  if (v.typeMismatch) return "Enter a full email address, such as name@company.com.";
  if (v.customError) return el.validationMessage;
  if (v.rangeUnderflow || v.patternMismatch) return el.dataset.invalid ?? "Check this field.";
  return "Check this field.";
}

export type SendStatus = "sending" | "sent" | "failed" | null;

/** Checks the fields in the browser, then hands a valid form to `send`, which saves it on the server. */
export function useCheckedForm(send?: (data: FormData) => Promise<boolean>) {
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState<FormData | null>(null);
  const [status, setStatus] = useState<SendStatus>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const controls = [...form.elements].filter((c): c is Control => "validity" in c && !!(c as Control).name);
    const invalid = controls.filter((c) => !c.checkValidity());
    setErrors(Object.fromEntries(invalid.map((c) => [c.name, messageFor(c)])));
    const data = invalid.length ? null : new FormData(form);
    setChecked(data);
    invalid[0]?.focus();
    if (!data || !send) return;
    setStatus("sending");
    send(data)
      .catch(() => false)
      .then((ok) => {
        setStatus(ok ? "sent" : "failed");
        if (ok) form.reset();
      });
  }

  // Once a field has shown an error, clear it as soon as the value is right.
  function onInput(e: FormEvent<HTMLFormElement>) {
    const el = e.target as Control;
    setChecked(null);
    if (status !== "sending") setStatus(null);
    if (errors[el.name] && el.checkValidity()) {
      setErrors((prev) => Object.fromEntries(Object.entries(prev).filter(([name]) => name !== el.name)));
    }
  }

  return { errors, checked, status, formProps: { noValidate: true, onSubmit, onInput } };
}

export function Field({
  name,
  label,
  error,
  hint,
  optional,
  className = "",
  children,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: (a11y: { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string }) => ReactNode;
}) {
  const described = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ");
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={name} className="mb-1.5 block font-display font-semibold text-ink">
        {label}
        {optional && <span className="font-sans text-[0.9375rem] font-normal text-body"> (optional)</span>}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="-mt-0.5 mb-2 text-[0.9375rem]">
          {hint}
        </p>
      )}
      {children({ id: name, name, "aria-invalid": error ? true : undefined, "aria-describedby": described || undefined })}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] text-red">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/** A field people never see. Bots fill it in, and the server then drops the message. */
export const Trap = () => <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />;

/** The confirmation, and the frame of the could-not-send message. */
export function NotConnected({ children }: { children: ReactNode }) {
  return (
    <div role="status" className="enter rounded-ctl border-s-4 border-brand bg-mist-deep p-5 text-ink">
      {children}
    </div>
  );
}
