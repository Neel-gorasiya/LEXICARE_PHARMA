import type { Metadata } from "next";
import { ButtonLink, PageHero, Photo } from "@/components/ui";
import { WorldMap } from "@/components/world-map";
import { company } from "@/lib/company";
import port from "@/images/port.jpg";
import office from "@/images/office-discussion.jpg";

export const metadata: Metadata = {
  title: "Global presence",
  description:
    "How Lexicare Pharma supplies overseas clients: purchase order, invoices, production, customs documents and freight.",
  alternates: { canonical: "/global-presence" },
};

const stages = [
  ["Purchase order", "Your order confirms the products, quantities and label."],
  ["Invoices", "We prepare the pro-forma invoice and the commercial invoice."],
  ["Production", "The products are made, tested and packed to the order."],
  ["Customs papers", "Our team prepares and submits the documents for clearance."],
  ["Freight", "A freight forwarding partner carries the goods to your country."],
];

const brief = [
  "The product and dosage form",
  "The quantity you expect to order",
  "Your label or ours",
  "The country of delivery",
  "Documents your importer or authority needs",
];

export default function GlobalPresence() {
  return (
    <>
      <PageHero
        title="Supplying clients outside India"
        lead="Lexicare exports finished products and manufactures for international companies, from its base in Gujarat."
        trail={[{ label: "About us", href: "/about" }, { label: "Global presence" }]}
        image={port}
        imageAlt="Cargo ship being loaded at a container terminal, seen from above"
      >
        <ButtonLink href="/contact#inquiry">Send an export inquiry</ButtonLink>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-12">
          <h2 className="t-h2 lg:col-span-5">International business</h2>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="t-lead text-ink">
              For more than a decade, Lexicare has met the demand of overseas clients for pharmaceutical and nutraceutical
              products.
            </p>
            <p className="mt-5">
              Some buy from our own line. Others are pharmaceutical companies that ask us to manufacture what they sell. In
              both cases the shipping method, delivery terms and mode of payment follow a set procedure.
            </p>
          </div>
        </div>
      </section>

      <section className="on-dark overflow-hidden bg-navy py-14 text-brand-pale lg:py-20">
        <div className="wrap">
          <WorldMap className="text-white" />
          <div className="mt-8 flex flex-col gap-2 border-t border-white/20 pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
            <p className="flex items-center gap-3 font-display text-lg font-semibold text-white">
              <span aria-hidden className="cross" />
              Ankleshwar, Gujarat, India
            </p>
            <p>Our manufacturing base and registered office</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="t-h2">From purchase order to shipment</h2>
          <ol className="mt-10 lg:mt-14">
            {stages.map(([title, text], i) => (
              <li key={title} className="grid gap-x-8 gap-y-1 border-t border-line py-6 last:border-b sm:grid-cols-12 sm:items-baseline lg:py-8">
                <span aria-hidden className="font-display font-semibold text-brand sm:col-span-1">{i + 1}</span>
                <h3 className="font-display text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-tight font-semibold tracking-[-0.015em] sm:col-span-5">
                  {title}
                </h3>
                <p className="sm:col-span-6">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-mist">
        <div className="wrap grid lg:min-h-[38rem] lg:grid-cols-12 lg:items-center">
          <div className="py-14 lg:col-span-5 lg:col-start-8 lg:py-20">
            <h2 className="t-h2">What to tell us in an export inquiry</h2>
            <ul className="mt-7 border-t border-brand-pale">
              {brief.map((b) => (
                <li key={b} className="border-b border-brand-pale py-3.5 text-ink">{b}</li>
              ))}
            </ul>
            <p className="mt-7">
              Write to{" "}
              <a href={`mailto:${company.email}`} className="font-semibold text-brand underline">
                {company.email}
              </a>{" "}
              or use the inquiry form. Our business development team handles export questions.
            </p>
            <ButtonLink href="/contact#inquiry" className="mt-7">
              Send an export inquiry
            </ButtonLink>
          </div>
        </div>
        <Photo
          src={office}
          alt="Three colleagues in business dress going through documents by an office window"
          sizes="(min-width: 1024px) 54vw, 100vw"
          className="h-72 sm:h-96 lg:absolute lg:inset-y-0 lg:start-0 lg:h-auto lg:w-[53%]"
        />
      </section>
    </>
  );
}
