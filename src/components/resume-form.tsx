"use client";

import { useRef, useState } from "react";
import { FileText, Upload } from "lucide-react";
import { company } from "@/lib/company";
import { buttonClass } from "./ui";
import { Field, NotConnected, useCheckedForm } from "./form";

const areas = ["Production", "Quality control", "Research and development", "Packaging", "Warehouse", "Export and business development", "Accounts"];
const MAX_MB = 5;

const fileError = (file?: File) => {
  if (!file) return "";
  if (!/\.(pdf|docx?)$/i.test(file.name)) return "Choose a PDF or Word file.";
  if (file.size > MAX_MB * 1024 * 1024) return `Choose a file smaller than ${MAX_MB} MB.`;
  return "";
};

export function ResumeForm() {
  const { errors, checked, formProps } = useCheckedForm();
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File>();
  const [over, setOver] = useState(false);

  function onFile() {
    const f = input.current?.files?.[0];
    input.current?.setCustomValidity(fileError(f));
    setFile(f);
  }

  return (
    <form {...formProps} aria-label="Resume submission" className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <Field name="name" label="Your name" error={errors.name}>
        {(a) => <input {...a} className="field" required autoComplete="name" data-required="Enter your name." />}
      </Field>
      <Field name="email" label="Email" error={errors.email}>
        {(a) => <input {...a} type="email" spellCheck={false} className="field" required autoComplete="email" data-required="Enter an email address so we can reply." />}
      </Field>
      <Field name="phone" label="Phone" optional>
        {(a) => <input {...a} type="tel" className="field" autoComplete="tel" />}
      </Field>
      <Field name="area" label="Area of work" error={errors.area}>
        {(a) => (
          <select {...a} className="field" required defaultValue="" data-required="Choose an area of work.">
            <option value="" disabled>
              Choose an area
            </option>
            {areas.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        )}
      </Field>
      <Field name="resume" label="Resume" hint={`PDF or Word, up to ${MAX_MB} MB.`} error={errors.resume} className="sm:col-span-2">
        {(a) => (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setOver(true);
            }}
            onDragLeave={() => setOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setOver(false);
              if (!input.current || !e.dataTransfer.files.length) return;
              input.current.files = e.dataTransfer.files;
              input.current.dispatchEvent(new Event("input", { bubbles: true }));
            }}
            className={`relative flex min-h-32 flex-col items-center justify-center gap-2 rounded-ctl border border-dashed p-6 text-center transition-colors focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand hover:bg-mist ${errors.resume ? "border-red" : "border-field"} ${over ? "bg-mist-deep" : "bg-white"}`}
          >
            {file ? <FileText aria-hidden className="size-6 text-brand" /> : <Upload aria-hidden className="size-6 text-brand" />}
            <span className="max-w-full truncate text-ink">
              {file ? file.name : <><span className="font-semibold text-brand underline">Choose a file</span> or drop it here</>}
            </span>
            <input
              {...a}
              ref={input}
              type="file"
              accept=".pdf,.doc,.docx"
              required
              data-required="Attach your resume."
              onInput={onFile}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </div>
        )}
      </Field>
      <Field name="note" label="A short note" optional className="sm:col-span-2">
        {(a) => <textarea {...a} rows={4} className="field" />}
      </Field>
      <div className="space-y-5 sm:col-span-2">
        {checked && (
          <NotConnected>
            <p className="font-display font-semibold">Your details are complete, but they have not been sent.</p>
            <p className="mt-1">
              Online applications are not connected yet. Please email your resume to{" "}
              <a href={`mailto:${company.email}?subject=${encodeURIComponent("Resume")}`} className="font-semibold text-brand underline">
                {company.email}
              </a>
              .
            </p>
          </NotConnected>
        )}
        <button type="submit" className={`${buttonClass()} w-full sm:w-auto`}>
          Submit resume
        </button>
      </div>
    </form>
  );
}
