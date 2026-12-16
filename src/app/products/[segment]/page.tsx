import type { Metadata } from "next";
import { CatalogueBrowser } from "@/components/catalogue-browser";
import { ButtonLink, InquiryBand, PageHero, Photo } from "@/components/ui";
import { segmentList, segments, type Product, type SegmentSlug } from "@/lib/catalogue";
import { getCatalogue, productsIn } from "@/lib/products";

type Props = { params: Promise<{ segment: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => segmentList.map((s) => ({ segment: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = segments[(await params).segment as SegmentSlug];
  return { title: s.title, description: s.summary, alternates: { canonical: `/products/${s.slug}` } };
}

export default async function SegmentPage({ params }: Props) {
  const s = segments[(await params).segment as SegmentSlug];

  const { products, categories } = await getCatalogue();
  const listed = productsIn(products, s.slug);
  const listedCategories = categories.filter((c) => listed.some((p) => p.category === c));
  // The cards label each product with what the filter chooses by: its category, or its dosage form in a one-category range.
  const byForm = listedCategories.length === 1;
  const cards: Product[] = listed.map((p) => ({ slug: p.slug, name: p.name, form: byForm ? p.form : p.category, pictures: p.pictures.slice(0, 1) }));
  const choices = byForm ? [...new Set(cards.map((c) => c.form).filter(Boolean))] : listedCategories;

  return (
    <>
      <PageHero
        title={s.title}
        lead={s.intro}
        trail={[{ label: "Products", href: "/products" }, { label: s.title }]}
        image={s.image}
        imageAlt={s.imageAlt}
        position="50% 60%"
      >
        <ButtonLink href="#catalogue">Browse the range</ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap">
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-8">
            <h2 className="t-h2 lg:col-span-6">Dosage forms in this range</h2>
            <p className="lg:col-span-5 lg:col-start-8">{s.summary}</p>
          </div>
          <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
            {s.pictures.map((p) => (
              <li key={p.alt} className={p.span}>
                <Photo src={p.image} alt={p.alt} sizes="(min-width: 640px) 50vw, 100vw" className="h-56 lg:h-72" />
                {p.form && <h3 className="t-h3 mt-4">{p.form}</h3>}
              </li>
            ))}
          </ul>
          {s.otherForms.length > 0 && (
            <ul className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {s.otherForms.map((f) => (
                <li key={f} className="t-h3 border-t border-line py-4">{f}</li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section id="catalogue" className="section border-t border-line">
        <div className="wrap">
          <h2 className="t-h2">{s.label} catalogue</h2>
          <p className="mt-4 mb-10 max-w-2xl">
            {listed.length} products{byForm ? "" : ` in ${listedCategories.length} categories`}. Open a product for its
            specification and trade information, or to request a call back.
          </p>
          <CatalogueBrowser
            segment={s.slug}
            forms={choices}
            products={cards}
            legend={byForm ? "Dosage form" : "Category"}
            allLabel="All products"
          />
        </div>
      </section>

      <InquiryBand
        title={`Ask about ${s.title.toLowerCase()}`}
        text="Tell us the dosage form, the quantity and the country of delivery, and we will come back to you."
      />
    </>
  );
}
