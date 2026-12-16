"use client";

import { company } from "@/lib/company";
import { buttonClass } from "./ui";
import { submitEnquiry } from "@/lib/enquiry-actions";
import { Field, NotConnected, Trap, useCheckedForm, type SendStatus } from "./form";

const subjects = [
  "Nutraceutical products",
  "Ayurvedic products",
  "Third-party manufacturing",
  "Export inquiry",
  "Something else",
];

const mailto = (f: FormData) => {
  const line = (label: string, key: string) => (f.get(key) ? `${label}: ${f.get(key)}\n` : "");
  const body =
    line("Product", "product") + (f.get("product") ? "\n" : "") +
    (f.get("message") ? `${f.get("message")}\n\n` : "") +
    line("Name", "name") + line("Company", "company") + line("Email", "email") + line("Phone", "phone") + line("Country", "country") +
    line("Best time to call", "time");
  return `mailto:${company.email}?subject=${encodeURIComponent(`Inquiry: ${f.get("subject")}`)}&body=${encodeURIComponent(body)}`;
};

/** What shows under a form once it is submitted: sent, or not sent with a way to send it by email. */
export function SendResult({ status, href }: { status: SendStatus; href: string | null }) {
  if (status === "sent") {
    return (
      <NotConnected>
        <p className="font-display font-semibold">Thank you. Your message has been sent.</p>
        <p className="mt-1">Our team will get back to you soon.</p>
      </NotConnected>
    );
  }
  return status === "failed" && href ? <NotSent href={href} /> : null;
}

export function NotSent({ href }: { href: string }) {
  return (
    <NotConnected>
      <p className="font-display font-semibold">Your message could not be sent just now.</p>
      <p className="mt-1">
        Please try again, or{" "}
        <a href={href} className="font-semibold text-brand underline">
          send it from your email app
        </a>{" "}
        with everything filled in, or call {company.phone.label}.
      </p>
    </NotConnected>
  );
}

/** The general form. With `product` it is a product page's enquiry form, and with `callBack` too its call back form. */
export function InquiryForm({ product, callBack = false }: { product?: string; callBack?: boolean }) {
  const { errors, checked, status, formProps } = useCheckedForm((f) =>
    submitEnquiry({ ...Object.fromEntries(f), best_time: f.get("time"), kind: product ? (callBack ? "callback" : "enquiry") : "general" }),
  );
  return (
    <form {...formProps} aria-label={product ? (callBack ? "Call back request" : "Product enquiry") : "Business inquiry"} className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      {product && (
        <>
          <input type="hidden" name="product" value={product} />
          <input type="hidden" name="subject" value={callBack ? `Call back about ${product}` : product} />
        </>
      )}
      <Trap />
      <Field name="name" label="Your name" error={errors.name}>
        {(a) => <input {...a} className="field" required autoComplete="name" data-required="Enter your name." />}
      </Field>
      {callBack ? (
        <Field name="phone" label="Phone, with country code" error={errors.phone}>
          {(a) => (
            <input
              {...a}
              type="tel"
              className="field"
              required
              pattern="[0-9+ \-\(\)]{6,20}"
              autoComplete="tel"
              data-required="Enter the number we should call."
              data-invalid="Enter the number in digits, such as +91 98765 43210."
            />
          )}
        </Field>
      ) : (
        <>
          <Field name="company" label="Company" optional>
            {(a) => <input {...a} className="field" autoComplete="organization" />}
          </Field>
          <Field name="email" label="Email" error={errors.email}>
            {(a) => <input {...a} type="email" spellCheck={false} className="field" required autoComplete="email" data-required="Enter an email address so we can reply." />}
          </Field>
          <Field name="phone" label="Phone" optional>
            {(a) => <input {...a} type="tel" className="field" autoComplete="tel" />}
          </Field>
        </>
      )}
      <Field name="country" label="Country" optional className={product && !callBack ? "sm:col-span-2" : ""}>
        {(a) => <input {...a} className="field" autoComplete="country-name" />}
      </Field>
      {!product && (
        <Field name="subject" label="What is it about?" error={errors.subject}>
          {(a) => (
            <select {...a} className="field" required defaultValue="" data-required="Choose a subject.">
              <option value="" disabled>
                Choose a subject
              </option>
              {subjects.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          )}
        </Field>
      )}
      {callBack ? (
        <Field name="time" label="Best time to call" optional>
          {(a) => <input {...a} className="field" />}
        </Field>
      ) : (
        <Field
          name="message"
          label={product ? "Your question" : "Your requirement"}
          hint={product ? undefined : "Product, dosage form, quantity and destination, if you know them."}
          error={errors.message}
          className="sm:col-span-2"
        >
          {(a) => <textarea {...a} rows={product ? 4 : 6} className="field" required data-required="Tell us what you need." />}
        </Field>
      )}
      <div className="space-y-5 sm:col-span-2">
        <SendResult status={status} href={checked && mailto(checked)} />
        <button type="submit" className={`${buttonClass()} w-full sm:w-auto`}>
          {status === "sending" ? "Sending…" : callBack ? "Request a call back" : product ? "Send enquiry" : "Send inquiry"}
        </button>
      </div>
    </form>
  );
}
