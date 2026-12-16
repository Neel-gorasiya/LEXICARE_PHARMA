import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { ProductInquiry } from "@/components/product-inquiry";
import { RequirementForm } from "@/components/requirement-form";
import { Breadcrumb } from "@/components/ui";
import { company } from "@/lib/company";
import { categorySlug, segments } from "@/lib/catalogue";
import { getCatalogue, productPath, productsIn } from "@/lib/products";

type Props = { params: Promise<{ segment: string; product: string }> };

// Products added in the admin after the build render on first visit.
export const dynamicParams = true;
export const generateStaticParams = async () => (await getCatalogue()).products.map((p) => ({ segment: p.segment, product: p.slug }));

async function find(params: Props["params"]) {
  const { segment, product } = await params;
  return (await getCatalogue()).products.find((p) => p.segment === segment && p.slug === product) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return {
    title: p.name,
    description: `${p.name} from ${company.shortName}: specification and trade information. Minimum order ${p.moq}.`,
    alternates: { canonical: productPath(p) },
  };
}

function Facts({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="border-t-2 border-brand">
      {rows.map(([term, value]) => (
        <div key={term} className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-line py-3.5 sm:grid-cols-[12rem_1fr]">
          <dt>{term}</dt>
          <dd className="text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default async function ProductPage({ params }: Props) {
  const p = await find(params);
  const s = segments[p.segment];
  const range = productsIn((await getCatalogue()).products, p.segment).filter((o) => o.slug !== p.slug);
  const sameCategory = range.filter((o) => o.category === p.category);
  const others = (sameCategory.length ? sameCategory : range).slice(0, 4);
  const key = p.specification.filter(([term]) => ["Dosage form", "Pack shown", "Shelf life"].includes(term));

  return (
    <article className="wrap pt-6 pb-20 lg:pb-28">
      <Breadcrumb
        trail={[
          { label: "Products", href: "/products" },
          { label: s.title, href: `/products/${s.slug}` },
          { label: p.category, href: `/products/${s.slug}?category=${categorySlug(p.category)}#catalogue` },
          { label: p.name },
        ]}
      />
      <div className="mt-6 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <ProductGallery pictures={p.pictures} />
        </div>
        <div className="lg:col-span-5 lg:ps-6">
          <p className="font-display font-semibold text-brand">{p.category}</p>
          <h1 className="t-h2 mt-2">{p.name}</h1>
          <p className="t-h3 mt-3 mb-7 text-brand">MOQ: {p.moq}</p>
          <Facts rows={key} />
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ProductInquiry name={p.name} />
          </div>
          <p className="mt-4">
            Or call{" "}
            <a href={company.phone.href} className="inline-flex min-h-11 items-center font-display font-semibold whitespace-nowrap text-brand hover:underline">
              {company.phone.label}
            </a>
          </p>
        </div>
      </div>

      <section id="requirement" className="mt-16 grid gap-8 bg-mist p-6 sm:p-10 lg:mt-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="t-h2">Tell us about your requirement</h2>
          <p className="mt-4">{p.name}</p>
          <p className="t-h3 mt-1 text-brand">MOQ: {p.moq}</p>
        </div>
        <div className="lg:col-span-8">
          <RequirementForm name={p.name} moq={p.moq} />
        </div>
      </section>

      <div className="mt-16 border-t border-line lg:mt-24">
        {p.about && (
          <section className="grid gap-x-8 gap-y-3 border-b border-line py-10 lg:grid-cols-12">
            <h2 className="t-h3 lg:col-span-4">About this product</h2>
            <div className="space-y-4 lg:col-span-8">
              {p.about.split("\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </section>
        )}
        {p.ingredients && (
          <section className="grid gap-x-8 gap-y-3 border-b border-line py-10 lg:grid-cols-12">
            <h2 className="t-h3 lg:col-span-4">Ingredients</h2>
            <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-8">
              {p.ingredients.map((i) => (
                <li key={i} className="border-b border-line py-3 font-display font-semibold text-ink">{i}</li>
              ))}
            </ul>
          </section>
        )}
        <section className="grid gap-x-8 gap-y-5 border-b border-line py-10 lg:grid-cols-12">
          <h2 className="t-h3 lg:col-span-4">Specification</h2>
          <div className="lg:col-span-8">
            <Facts rows={p.specification} />
          </div>
        </section>
        <section className="grid gap-x-8 gap-y-5 border-b border-line py-10 lg:grid-cols-12">
          <h2 className="t-h3 lg:col-span-4">Trade information</h2>
          <div className="lg:col-span-8">
            <Facts rows={p.trade} />
          </div>
        </section>
        {p.questions && (
          <section className="grid gap-x-8 gap-y-5 border-b border-line py-10 lg:grid-cols-12">
            <h2 className="t-h3 lg:col-span-4">Questions and answers</h2>
            <div className="divide-y divide-line border-y border-line lg:col-span-8">
              {p.questions.map(([question, answer]) => (
                <details key={question} className="group">
                  <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 font-display font-semibold text-ink hover:text-brand [&::-webkit-details-marker]:hidden">
                    {question}
                    <ChevronDown aria-hidden className="size-5 shrink-0 text-brand transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="pb-5">{answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}
      </div>

      <section className="mt-16 lg:mt-24">
        <h2 className="t-h2">{sameCategory.length ? `More in ${p.category}` : `More ${s.title.toLowerCase()}`}</h2>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => (
            <li key={o.slug}>
              <ProductCard segment={o.segment} product={o} />
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
