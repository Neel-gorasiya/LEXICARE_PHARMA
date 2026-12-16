"use client";

import { useActionState, useRef, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { CircleAlert, CircleCheck, Plus, Trash2 } from "lucide-react";
import { buttonClass } from "@/components/ui";
import { saveProduct, type SaveState } from "./actions";
import { specials, type Pair } from "./fields";

export type ProductValues = {
  id: number | null;
  name: string;
  slug: string;
  segment: string;
  category: string;
  form: string;
  moq: string;
  status: string;
  about: string;
  ingredients: string[];
  specification: Pair[];
  trade: Pair[];
  questions: Pair[];
};

const label = "mb-1.5 block font-display font-semibold text-ink";

function Field({ name, title, error, hint, children, className = "" }: { name: string; title: string; error?: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className={label}>{title}</label>
      {hint && <p className="-mt-0.5 mb-2 text-[0.9375rem]">{hint}</p>}
      {children}
      {error && (
        <p id={`${name}-error`} className="mt-1.5 flex items-center gap-1.5 text-[0.9375rem] text-red">
          <CircleAlert aria-hidden className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

/** Editable two-column rows, such as the specification table. Empty rows are dropped on save. */
function Rows({ name, initial, term, value, long, suggest = [] }: { name: string; initial: Pair[]; term: string; value: string; long?: boolean; suggest?: string[] }) {
  const start: Pair[] = initial.length ? initial : suggest.map((s) => [s, ""]);
  const [list, setList] = useState(() => start.map((p, key) => ({ key, p })));
  const nextKey = () => Math.max(-1, ...list.map((r) => r.key)) + 1;
  return (
    <div>
      <ul className="space-y-3">
        {list.map(({ key, p }, i) => (
          <li key={key} className={`grid gap-2 ${long ? "" : "sm:grid-cols-[minmax(0,15rem)_1fr_auto]"} rounded-ctl border border-line bg-mist/40 p-3`}>
            <input name={`${name}_term`} defaultValue={p[0]} aria-label={`${term} ${i + 1}`} placeholder={term} className="field" />
            {long ? (
              <textarea name={`${name}_value`} defaultValue={p[1]} aria-label={`${value} ${i + 1}`} placeholder={value} rows={2} className="field" />
            ) : (
              <input name={`${name}_value`} defaultValue={p[1]} aria-label={`${value} ${i + 1}`} placeholder={value} className="field" />
            )}
            <button
              type="button"
              onClick={() => setList(list.filter((r) => r.key !== key))}
              className="inline-flex min-h-11 items-center justify-center gap-2 justify-self-start rounded-ctl px-3 text-body hover:bg-white hover:text-red"
            >
              <Trash2 aria-hidden className="size-4.5" />
              <span className={long ? "" : "sm:sr-only"}>Remove row {i + 1}</span>
            </button>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setList([...list, { key: nextKey(), p: ["", ""] }])} className="mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:underline">
        <Plus aria-hidden className="size-4.5" />
        Add row
      </button>
    </div>
  );
}

export function ProductForm({ product, categories }: { product: ProductValues; categories: string[] }) {
  const [state, action] = useActionState<SaveState, FormData>(saveProduct.bind(null, product.id), null);
  const [pending, start] = useTransition();
  const [slug, setSlug] = useState(product.slug);
  const slugTouched = useRef(!!product.id);
  const e = state?.errors ?? {};
  const special = (k: keyof typeof specials) => product[specials[k][0]].find(([t]) => t === specials[k][1])?.[1] ?? "";
  const without = (list: Pair[]) => list.filter(([t]) => !Object.values(specials).some(([, term]) => term === t));
  const invalid = (k: string) => (e[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {});

  // Submit by hand: a form action would reset every field after a failed check.
  const submit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const data = new FormData(ev.currentTarget);
    start(() => action(data));
  };

  return (
    <form onSubmit={submit} className="space-y-6" noValidate>
      <section className="rounded-ctl border border-line bg-white p-5 sm:p-6">
        <h2 className="t-h3 mb-5">Basic details</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field name="name" title="Product name" error={e.name} className="sm:col-span-2">
            <input
              id="name"
              name="name"
              defaultValue={product.name}
              required
              className="field"
              {...invalid("name")}
              onChange={(ev) => !slugTouched.current && setSlug(ev.target.value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""))}
            />
          </Field>
          <Field name="slug" title="Web address" error={e.slug} hint={product.id ? "Fixed once a product is created, so links to it keep working." : undefined} className="sm:col-span-2">
            <div className="flex items-stretch">
              <span className="hidden items-center rounded-s-ctl border border-e-0 border-field bg-mist px-3 text-[0.9375rem] sm:flex">/products/…/</span>
              <input
                id="slug"
                name="slug"
                value={slug}
                readOnly={!!product.id}
                onChange={(ev) => {
                  slugTouched.current = true;
                  setSlug(ev.target.value);
                }}
                className="field sm:rounded-s-none read-only:bg-mist read-only:text-body"
                {...invalid("slug")}
              />
            </div>
          </Field>
          <Field name="segment" title="Range" error={e.segment}>
            <select id="segment" name="segment" defaultValue={product.segment} className="field" {...invalid("segment")}>
              <option value="nutraceutical">Nutraceutical</option>
              <option value="ayurvedic">Ayurvedic</option>
            </select>
          </Field>
          <Field name="category" title="Category" error={e.category} hint="Pick one, or type a new name to add a category.">
            <input id="category" name="category" list="category-list" defaultValue={product.category} className="field" autoComplete="off" {...invalid("category")} />
            <datalist id="category-list">
              {categories.map((c) => <option key={c} value={c} />)}
            </datalist>
          </Field>
          <Field name="form" title="Dosage form">
            <input id="form" name="form" defaultValue={product.form} placeholder="Tablets, Softgel capsules, Syrups…" className="field" />
          </Field>
          <Field name="status" title="Status" error={e.status}>
            <select id="status" name="status" defaultValue={product.status} className="field">
              <option value="published">Published: shown on the website</option>
              <option value="draft">Draft: hidden from the website</option>
              <option value="archived">Archived: hidden and set aside</option>
            </select>
          </Field>
        </div>
      </section>

      <section className="rounded-ctl border border-line bg-white p-5 sm:p-6">
        <h2 className="t-h3 mb-5">Order and pack</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field name="moq" title="Minimum order quantity" error={e.moq} hint="Number then unit, such as 5000 boxes.">
            <input id="moq" name="moq" defaultValue={product.moq} className="field" {...invalid("moq")} />
          </Field>
          <Field name="packaging" title="Packaging" hint="Shown in trade information.">
            <input id="packaging" name="packaging" defaultValue={special("packaging")} placeholder="As per buyer's requirement" className="field" />
          </Field>
          <Field name="shelfLife" title="Shelf life" hint="Shown in the specification.">
            <input id="shelfLife" name="shelfLife" defaultValue={special("shelfLife")} placeholder="2 years" className="field" />
          </Field>
        </div>
      </section>

      <section className="rounded-ctl border border-line bg-white p-5 sm:p-6">
        <h2 className="t-h3 mb-5">Description and ingredients</h2>
        <div className="grid gap-5">
          <Field name="about" title="About this product" hint="Each line becomes its own paragraph on the website.">
            <textarea id="about" name="about" defaultValue={product.about} rows={7} className="field" />
          </Field>
          <Field name="ingredients" title="Ingredients" hint="One per line.">
            <textarea id="ingredients" name="ingredients" defaultValue={product.ingredients.join("\n")} rows={6} className="field" />
          </Field>
        </div>
      </section>

      <section className="rounded-ctl border border-line bg-white p-5 sm:p-6">
        <h2 className="t-h3">Specification</h2>
        <p className="mt-1 mb-5">Dosage form, pack, storage and the like. Shelf life is set above.</p>
        <Rows name="specification" initial={without(product.specification)} term="Term" value="Value" suggest={["Dosage form", "Pack shown", "Storage", "Dosage guidelines"]} />
      </section>

      <section className="rounded-ctl border border-line bg-white p-5 sm:p-6">
        <h2 className="t-h3">Trade information</h2>
        <p className="mt-1 mb-5">Supply, delivery, payment and certifications. Minimum order and packaging are set above.</p>
        <Rows name="trade" initial={without(product.trade)} term="Term" value="Value" suggest={["Supply ability", "Delivery time", "FOB port", "Payment terms", "Sample available", "Certifications"]} />
      </section>

      <section className="rounded-ctl border border-line bg-white p-5 sm:p-6">
        <h2 className="t-h3">Questions and answers</h2>
        <p className="mt-1 mb-5">Optional. Shown at the foot of the product page.</p>
        <Rows name="question" initial={product.questions} term="Question" value="Answer" long />
      </section>

      <div className="sticky bottom-0 z-10 -mx-5 flex flex-col gap-3 border-t border-line bg-white/95 px-5 py-4 backdrop-blur sm:-mx-8 sm:flex-row sm:items-center sm:px-8 lg:-mx-10 lg:px-10">
        <button type="submit" disabled={pending} className={`${buttonClass()} disabled:opacity-60 sm:min-w-44`}>
          {pending ? "Saving…" : product.id ? "Save changes" : "Create product"}
        </button>
        {state?.message && !pending && (
          <p role="status" className={`flex items-center gap-2 font-semibold ${state.ok ? "text-[#17663a]" : "text-red"}`}>
            {state.ok ? <CircleCheck aria-hidden className="size-5" /> : <CircleAlert aria-hidden className="size-5" />}
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
