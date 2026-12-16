"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { categorySlug, type Product, type SegmentSlug } from "@/lib/catalogue";
import { ProductCard } from "./product-card";
import { buttonClass } from "./ui";

export function CatalogueBrowser({
  segment,
  forms,
  products,
  legend = "Dosage form",
  allLabel = "All forms",
}: {
  segment: SegmentSlug;
  /** The filter choices, matched against each product's `form`. */
  forms: string[];
  products: Product[];
  legend?: string;
  allLabel?: string;
}) {
  const [query, setQuery] = useState("");
  const [form, setForm] = useState("All");

  // A link such as ?category=lozenges opens the catalogue on that choice. Read after load: the page itself is static.
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get("category");
    const match = forms.find((f) => categorySlug(f) === wanted);
    if (match) setForm(match); // eslint-disable-line react-hooks/set-state-in-effect
  }, [forms]);

  const choose = (f: string) => {
    setForm(f);
    const url = new URL(location.href);
    if (f === "All") url.searchParams.delete("category");
    else url.searchParams.set("category", categorySlug(f));
    history.replaceState(history.state, "", url);
  };
  const q = query.trim().toLowerCase();
  const shown = products.filter((p) => (form === "All" || p.form === form) && p.name.toLowerCase().includes(q));

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <div className="lg:sticky lg:top-32">
          <label htmlFor="product-search" className="mb-1.5 block font-display font-semibold text-ink">
            Search this range
          </label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 start-3.5 size-5 -translate-y-1/2 text-brand" />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="field !ps-11"
              placeholder="Product name"
            />
          </div>
          <fieldset className="mt-7">
            <legend className="font-display font-semibold text-ink">{legend}</legend>
            <div className="mt-2 flex flex-wrap gap-2 lg:flex-col lg:gap-0">
              {["All", ...forms].map((f) => (
                <label
                  key={f}
                  className="relative flex min-h-11 cursor-pointer items-center rounded-ctl border border-line px-4 has-checked:border-brand has-checked:bg-mist-deep has-checked:font-semibold has-checked:text-brand-dark has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand lg:rounded-none lg:border-x-0 lg:border-t-0 lg:px-3 lg:hover:bg-mist lg:has-checked:border-line"
                >
                  <input type="radio" name="form" value={f} checked={form === f} onChange={() => choose(f)} className="sr-only" />
                  <span className="flex-1">{f === "All" ? allLabel : f}</span>
                  <span className="ps-2 text-[0.9375rem] font-normal text-body tabular-nums">
                    {f === "All" ? products.length : products.filter((p) => p.form === f).length}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
      <div className="lg:col-span-9">
        <p role="status" className="sr-only">
          {shown.length} shown
        </p>
        {shown.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {shown.map((p, i) => (
              <li key={`${p.slug}-${i}`}>
                <ProductCard product={p} segment={segment} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="border border-line bg-mist px-6 py-16 text-center">
            <h3 className="t-h3">No product matches this search</h3>
            <p className="mx-auto mt-2 max-w-md">Try another name or dosage form, or ask us about a product that is not listed.</p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                choose("All");
              }}
              className={`${buttonClass("outline")} mt-6`}
            >
              Clear the search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
