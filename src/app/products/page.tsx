import type { Metadata } from "next";
import { ArrowLink, ButtonLink, InquiryBand, PageHero, Photo } from "@/components/ui";
import { segmentList } from "@/lib/catalogue";
import softgelsBlue from "@/images/softgels-blue.jpg";

export const metadata: Metadata = {
  title: "Products",
  description: "Nutraceutical and ayurvedic product ranges from Lexicare Pharma, arranged by dosage form.",
  alternates: { canonical: "/products" },
};

const steps = [
  ["Choose a range", "Start with nutraceutical or ayurvedic products."],
  ["Filter by dosage form", "Narrow the range to softgels, tablets, syrups or another form."],
  ["Ask about a product", "Each product page carries an inquiry button that leads to our business development team."],
];

export default function Products() {
  return (
    <>
      <PageHero
        title="Nutraceutical and ayurvedic products"
        lead="Our catalogue is arranged in two ranges, and by dosage form within each."
        trail={[{ label: "Products" }]}
        image={softgelsBlue}
        imageAlt="Blue softgel capsules on a pale surface"
        position="10% 50%"
      >
        <ButtonLink href="/products/nutraceutical">Nutraceutical</ButtonLink>
        <ButtonLink href="/products/ayurvedic" style="outline">
          Ayurvedic
        </ButtonLink>
      </PageHero>

      {segmentList.map((s, i) => (
        <section key={s.slug} className={`section ${i ? "border-t border-line" : ""}`}>
          <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
            <Photo
              src={s.image}
              alt={s.imageAlt}
              sizes="(min-width: 1024px) 58vw, 100vw"
              position="50% 60%"
              className={`h-72 sm:h-96 lg:h-auto lg:min-h-[34rem] ${i ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-7"}`}
            />
            <div className={`flex flex-col justify-center ${i ? "lg:col-span-6" : "lg:col-span-4 lg:col-start-9"}`}>
              <h2 className="t-h2">{s.name}</h2>
              <p className="mt-4">{s.intro}</p>
              <ul className={`mt-7 border-t border-line ${i ? "sm:grid sm:grid-cols-2 sm:gap-x-8" : ""}`}>
                {s.forms.map((f) => (
                  <li key={f} className="border-b border-line py-3 font-display font-semibold text-ink">
                    {f}
                  </li>
                ))}
              </ul>
              <ArrowLink href={`/products/${s.slug}`} className="mt-6 self-start text-brand">
                Browse {s.name.toLowerCase()}
              </ArrowLink>
            </div>
          </div>
        </section>
      ))}

      <section className="section bg-mist">
        <div className="wrap">
          <h2 className="t-h2">Finding a product</h2>
          <ol className="mt-10 grid gap-x-8 lg:grid-cols-3">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t border-brand-light py-6">
                <h3 className="t-h3 flex items-baseline gap-3">
                  <span className="text-brand">{i + 1}</span>
                  {title}
                </h3>
                <p className="mt-2">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <InquiryBand
        title="Need a product made under your own label?"
        text="We manufacture for other companies as well as for our own ranges."
      />
    </>
  );
}
