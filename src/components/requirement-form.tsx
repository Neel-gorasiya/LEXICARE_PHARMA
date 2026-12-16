"use client";

import { useRef } from "react";
import { company } from "@/lib/company";
import { dialCodes } from "@/lib/dial-codes";
import { submitEnquiry } from "@/lib/enquiry-actions";
import { Field, Trap, useCheckedForm } from "./form";
import { SendResult } from "./inquiry-form";
import { buttonClass } from "./ui";

const units = ["boxes", "bottles", "pieces", "units", "kilograms", "tons"];
// The steps above the minimum order that the old website offers as one-click quantities.
const steps = [50, 150, 300, 500, 750, 1050];

const mailto = (product: string, f: FormData) => {
  const body = [
    `Product: ${product}`,
    `Quantity: ${f.get("req-quantity")} ${f.get("req-unit")}`,
    f.get("req-detail") && `Additional detail: ${f.get("req-detail")}`,
    `Mobile: ${f.get("req-code")} ${f.get("req-mobile")}`,
  ].filter(Boolean);
  return `mailto:${company.email}?subject=${encodeURIComponent(`Requirement: ${product}`)}&body=${encodeURIComponent(body.join("\n"))}`;
};

/** "Tell us about your requirement" on a product page. `moq` reads like "5000 boxes". */
export function RequirementForm({ name, moq }: { name: string; moq: string }) {
  const { errors, checked, status, formProps } = useCheckedForm((f) =>
    submitEnquiry({
      kind: "quote",
      product: name,
      quantity: `${f.get("req-quantity")} ${f.get("req-unit")}`,
      message: f.get("req-detail"),
      phone: `${f.get("req-code")} ${f.get("req-mobile")}`,
      website: f.get("website"),
    }),
  );
  const quantity = useRef<HTMLInputElement>(null);
  const unit = useRef<HTMLSelectElement>(null);
  const [minimum, moqUnit] = moq.split(" ");
  const unitChoices = units.includes(moqUnit) ? units : [moqUnit, ...units];

  const pick = (value: number) => {
    quantity.current!.value = String(value);
    // The form clears old errors and the finished message on input events, which a set value does not fire.
    quantity.current!.dispatchEvent(new Event("input", { bubbles: true }));
  };
  // The minimum order only applies in the unit it is stated in.
  const syncMinimum = () => {
    quantity.current!.min = unit.current!.value === moqUnit ? minimum : "1";
    quantity.current!.dispatchEvent(new Event("input", { bubbles: true }));
  };

  return (
    <form {...formProps} aria-label="Your requirement" className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
      <Trap />
      <Field name="req-quantity" label="Quantity" error={errors["req-quantity"]}>
        {(a) => (
          <input
            {...a}
            ref={quantity}
            type="number"
            inputMode="numeric"
            min={minimum}
            defaultValue={minimum}
            className="field"
            required
            data-required="Enter the quantity you need."
            data-invalid={`The minimum order is ${moq}.`}
          />
        )}
      </Field>
      <Field name="req-unit" label="Unit">
        {(a) => (
          <select {...a} ref={unit} defaultValue={moqUnit} onChange={syncMinimum} className="field capitalize">
            {unitChoices.map((u) => (
              <option key={u}>{u}</option>
            ))}
          </select>
        )}
      </Field>
      <div role="group" aria-label="Quick quantities" className="-mt-2 flex flex-wrap gap-2 sm:col-span-2">
        {steps.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => pick(Number(minimum) + s)}
            className="min-h-11 rounded-ctl border border-line bg-mist px-4 text-ink transition-colors hover:border-brand hover:text-brand"
          >
            {Number(minimum) + s}
          </button>
        ))}
      </div>
      <Field name="req-detail" label="Additional detail" optional className="sm:col-span-2">
        {(a) => <textarea {...a} rows={3} className="field" />}
      </Field>
      <div className="grid gap-x-5 gap-y-6 sm:col-span-2 sm:grid-cols-[17rem_1fr]">
        <Field name="req-code" label="Country code">
          {(a) => (
            <select {...a} defaultValue="+91" autoComplete="tel-country-code" className="field">
              {dialCodes.map(([country, code]) => (
                <option key={country} value={code}>{`${country} (${code})`}</option>
              ))}
            </select>
          )}
        </Field>
        <Field name="req-mobile" label="Mobile number" error={errors["req-mobile"]}>
          {(a) => (
            <input
              {...a}
              type="tel"
              autoComplete="tel-national"
              pattern="[0-9 \-]{6,16}"
              className="field"
              required
              data-required="Enter a mobile number so we can reply."
              data-invalid="Enter the number in digits, without the country code."
            />
          )}
        </Field>
      </div>
      <div className="space-y-5 sm:col-span-2">
        <SendResult status={status} href={checked && mailto(name, checked)} />
        <button type="submit" className={`${buttonClass()} w-full sm:w-auto sm:min-w-56`}>
          {status === "sending" ? "Sending…" : "Submit Now"}
        </button>
      </div>
    </form>
  );
}
